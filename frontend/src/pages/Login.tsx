import { useState, useEffect, useActionState } from "react";
import { toast } from "sonner";
import { Button } from "../components/Button";
import { Card } from "../components/Card";
import { Input } from "../components/Input";
import { Mail, Lock } from "lucide-react";
import { authSchema, type loginDTO } from "@saas/shared";
import { authApi } from "../api/auth.api";

type FieldName = "email" | "password";
type FieldErrors = Partial<Record<FieldName, string>>;

const Login = () => {
  const [values, setValues] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState<FieldErrors>({});
  const [touched, setTouched] = useState<Partial<Record<FieldName, boolean>>>({});

  const validateField = (field: FieldName, value: string) => {
    const fieldSchema = authSchema.shape[field];
    const result = fieldSchema.safeParse(value);

    setErrors((prev) => ({
      ...prev,
      [field]: result.success ? undefined : result.error.issues[0]?.message,
    }));
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      if (touched.email) validateField("email", values.email);
      if (touched.password) validateField("password", values.password);
    }, 1000);

    return () => clearTimeout(timer);
  }, [values, touched]);

  const handleBlur = (field: FieldName) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    validateField(field, values[field]);
  };

  const handleChange = (field: FieldName, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    setTouched((prev) => ({ ...prev, [field]: true }));
  };

  const loginAction = async (_prevState: unknown, _formData: FormData) => {
    setTouched({ email: true, password: true });

    const result = authSchema.safeParse(values);

    if (!result.success) {
      const fieldErrors = result.error.flatten().fieldErrors;
      setErrors({
        email: fieldErrors.email?.[0],
        password: fieldErrors.password?.[0],
      });
      return null;
    }

    const payload: loginDTO = result.data;
    // Centralized axios automatically shows toast.error if this fails
    const response = await authApi.login(payload);

    if (response.success) {
      toast.success(response.message || "Signed in successfully!");
      console.log("Logged in user:", response.data);
      // TODO: Navigate to dashboard
    }

    return null;
  };

  const [, formAction, isPending] = useActionState(loginAction, null);

  return (
    <div style={{ width: "100%", maxWidth: "400px", margin: "0 auto" }}>
      <form action={formAction}>
        <Card
          color="white"
          padding="lg"
          fullWidth
          header={<span>Sign In to EduSys</span>}
          footer={
            <span style={{ fontSize: "0.85rem" }}>
              New here? Create an account
            </span>
          }
        >
          <Input
            name="email"
            label="Email Address"
            type="email"
            placeholder="you@gmail.com"
            leftIcon={<Mail size={18} />}
            value={values.email}
            onChange={(e) => handleChange("email", e.target.value)}
            onBlur={() => handleBlur("email")}
            errorMessage={errors.email}
            required
            fullWidth
            maxLength={254}
          />

          <Input
            name="password"
            label="Password"
            type="password"
            placeholder="Password"
            leftIcon={<Lock size={18} />}
            value={values.password}
            onChange={(e) => handleChange("password", e.target.value)}
            onBlur={() => handleBlur("password")}
            errorMessage={errors.password}
            required
            fullWidth
            minLength={8}
            maxLength={16}
          />

          <Button type="submit" fullWidth disabled={isPending}>
            {isPending ? "Signing In..." : "Sign In"}
          </Button>
        </Card>
      </form>
    </div>
  );
};

export default Login;

