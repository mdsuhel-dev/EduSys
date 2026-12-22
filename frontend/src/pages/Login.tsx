import { useState, useEffect, useActionState } from "react";
import { Button } from "../components/Button";
import { Card } from "../components/Card";
import { Input } from "../components/Input";
import { Mail, Lock } from "lucide-react";
import {Link} from "react-router"
import { authSchema, type loginDTO } from "@saas/shared";

type FieldName = "email" | "password";
type FieldErrors = Partial<Record<FieldName, string>>;

const Login = () => {
  const [values, setValues] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState<FieldErrors>({});
  // Track which fields the user has interacted with so untouched fields don't show errors early
  const [touched, setTouched] = useState<Partial<Record<FieldName, boolean>>>({});

  // Helper to validate a single field using your shared Zod schema
  const validateField = (field: FieldName, value: string) => {
    const fieldSchema = authSchema.shape[field];
    const result = fieldSchema.safeParse(value);

    setErrors((prev) => ({
      ...prev,
      [field]: result.success ? undefined : result.error.issues[0]?.message,
    }));
  };

  // 1. Debounced validation: runs 1 second after the user stops typing
  useEffect(() => {
    const timer = setTimeout(() => {
      if (touched.email) validateField("email", values.email);
      if (touched.password) validateField("password", values.password);
    }, 1000);

    return () => clearTimeout(timer); // Reset timer on every keystroke
  }, [values, touched]);

  // 2. Immediate validation when switching to another input field
  const handleBlur = (field: FieldName) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    validateField(field, values[field]);
  };

  const handleChange = (field: FieldName, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    setTouched((prev) => ({ ...prev, [field]: true }));
  };

  // 3. Full form validation on submit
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
    console.log("Valid payload:", payload);

    // TODO: Add backend API call here using `payload`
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
          header={<span>Login to EduSys</span>}
          footer={
            <span style={{ fontSize: "0.85rem" }}>
              New here? <Link to="/signup">Create an account</Link>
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
