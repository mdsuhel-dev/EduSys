import { useState, useEffect, useActionState } from "react";
import { toast } from "sonner";
import { Button } from "../components/Button";
import { Card } from "../components/Card";
import { Input } from "../components/Input";
import { Mail, Lock } from "lucide-react";
import { authSchema, signupSchema, type loginDTO } from "@saas/shared";
import { authApi } from "../api/auth.api";

type FieldName = "email" | "password" | "confirmPassword";
type FieldErrors = Partial<Record<FieldName, string>>;

const Signup = () => {
  const [values, setValues] = useState({
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [errors, setErrors] = useState<FieldErrors>({});
  const [touched, setTouched] = useState<Partial<Record<FieldName, boolean>>>({});

  const validateField = (field: FieldName, currentValues: typeof values) => {
    if (field === "confirmPassword") {
      if (!currentValues.confirmPassword) {
        setErrors((prev) => ({
          ...prev,
          confirmPassword: "Please confirm your password",
        }));
      } else if (currentValues.password !== currentValues.confirmPassword) {
        setErrors((prev) => ({
          ...prev,
          confirmPassword: "Passwords do not match",
        }));
      } else {
        setErrors((prev) => ({ ...prev, confirmPassword: undefined }));
      }
      return;
    }

    const fieldSchema = authSchema.shape[field];
    const result = fieldSchema.safeParse(currentValues[field]);

    setErrors((prev) => ({
      ...prev,
      [field]: result.success ? undefined : result.error.issues[0]?.message,
      ...(field === "password" && touched.confirmPassword
        ? {
            confirmPassword:
              currentValues.confirmPassword !== currentValues.password
                ? "Passwords do not match"
                : undefined,
          }
        : {}),
    }));
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      if (touched.email) validateField("email", values);
      if (touched.password) validateField("password", values);
      if (touched.confirmPassword) validateField("confirmPassword", values);
    }, 1000);

    return () => clearTimeout(timer);
  }, [values, touched]);

  const handleBlur = (field: FieldName) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    validateField(field, values);
  };

  const handleChange = (field: FieldName, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    setTouched((prev) => ({ ...prev, [field]: true }));
  };

  const signupAction = async (_prevState: unknown, _formData: FormData) => {
    setTouched({ email: true, password: true, confirmPassword: true });

    const result = signupSchema.safeParse(values);

    if (!result.success) {
      const fieldErrors = result.error.flatten().fieldErrors;
      setErrors({
        email: fieldErrors.email?.[0],
        password: fieldErrors.password?.[0],
        confirmPassword: fieldErrors.confirmPassword?.[0],
      });
      return null;
    }

    // Strip confirmPassword so payload matches loginDTO { email, password }
    const {
      confirmPassword: _ignored,
      ...payload
    }: { confirmPassword: string } & loginDTO = result.data;

    // Centralized axios automatically shows toast.error if this fails
    const response = await authApi.signup(payload);

    if (response.success) {
      toast.success(response.message || "Account created successfully!");
      console.log("Created user:", response.data);
      // TODO: Navigate to dashboard or login
    }

    return null;
  };

  const [, formAction, isPending] = useActionState(signupAction, null);

  return (
    <div style={{ width: "100%", maxWidth: "400px", margin: "0 auto" }}>
      <form action={formAction}>
        <Card
          color="white"
          padding="lg"
          fullWidth
          header={<span>Create an EduSys Account</span>}
          footer={
            <span style={{ fontSize: "0.85rem" }}>
              Already have an account? Sign in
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

          <Input
            name="confirmPassword"
            label="Confirm Password"
            type="password"
            placeholder="Confirm Password"
            leftIcon={<Lock size={18} />}
            value={values.confirmPassword}
            onChange={(e) => handleChange("confirmPassword", e.target.value)}
            onBlur={() => handleBlur("confirmPassword")}
            errorMessage={errors.confirmPassword}
            required
            fullWidth
            minLength={8}
            maxLength={16}
          />

          <Button type="submit" fullWidth disabled={isPending}>
            {isPending ? "Creating Account..." : "Create Account"}
          </Button>
        </Card>
      </form>
    </div>
  );
};

export default Signup;

