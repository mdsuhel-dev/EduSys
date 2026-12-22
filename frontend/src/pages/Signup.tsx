import { useState, useEffect, useActionState } from "react";
import { Button } from "../components/Button";
import { Card } from "../components/Card";
import { Input } from "../components/Input";
import { Mail, Lock } from "lucide-react";
import { authSchema, signupSchema, type loginDTO } from "@saas/shared";
import { Link } from "react-router";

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

  // Helper to validate a single field (including cross-field password match)
  const validateField = (
    field: FieldName,
    currentValues: typeof values
  ) => {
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

    // Validate email or password against authSchema
    const fieldSchema = authSchema.shape[field];
    const result = fieldSchema.safeParse(currentValues[field]);

    setErrors((prev) => ({
      ...prev,
      [field]: result.success ? undefined : result.error.issues[0]?.message,
      // Re-check confirmPassword if password changes while confirmPassword is already touched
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

  // 1. Debounced validation: runs 1 second after the user stops typing
  useEffect(() => {
    const timer = setTimeout(() => {
      if (touched.email) validateField("email", values);
      if (touched.password) validateField("password", values);
      if (touched.confirmPassword) validateField("confirmPassword", values);
    }, 1000);

    return () => clearTimeout(timer);
  }, [values, touched]);

  // 2. Immediate validation when switching to another input field
  const handleBlur = (field: FieldName) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    validateField(field, values);
  };

  const handleChange = (field: FieldName, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    setTouched((prev) => ({ ...prev, [field]: true }));
  };

  // 3. Full form validation on submit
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
    const { confirmPassword: _ignored, ...payload }: { confirmPassword: string } & loginDTO = result.data;
    console.log("Valid signup payload:", payload);

    // TODO: Add backend API call here using `payload`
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
          header={<span>Register on EduSys </span>}
          footer={
            <span style={{ fontSize: "0.85rem" }}>
              Already have an account? <Link to="/login">Log In</Link>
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
