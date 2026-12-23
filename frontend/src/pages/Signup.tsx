import { useState, useEffect, type FormEvent } from "react";
import { toast } from "sonner";
import { Button } from "../components/Button";
import { Card } from "../components/Card";
import { Input } from "../components/Input";
import { Mail, Lock } from "lucide-react";
import { Link, useNavigate } from "react-router";
import { authCredentialsSchema, signupSchema, type LoginDTO } from "@saas/shared";
import { authApi } from "../api/auth.api";
import { useAuth } from "../context/AuthContext";

type FieldName = "email" | "password" | "confirmPassword";
type FieldErrors = Partial<Record<FieldName, string>>;

const Signup = () => {
  const navigate = useNavigate();
  const { setUser } = useAuth();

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

    const fieldSchema = authCredentialsSchema.shape[field];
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

  const [isPending, setIsPending] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setTouched({ email: true, password: true, confirmPassword: true });

    const result = signupSchema.safeParse(values);

    if (!result.success) {
      const fieldErrors = result.error.flatten().fieldErrors;
      setErrors({
        email: fieldErrors.email?.[0],
        password: fieldErrors.password?.[0],
        confirmPassword: fieldErrors.confirmPassword?.[0],
      });
      return;
    }

    // Remove confirmation-only field before sending the login credentials.
    const {
      confirmPassword: _ignored,
      ...payload
    }: { confirmPassword: string } & LoginDTO = result.data;

    setIsPending(true);
    try {
      const response = await authApi.signup(payload);

      if (response.success && response.data) {
        setUser(response.data);
        toast.success(response.message || "Account created successfully!");
        if (response.data.status === 'pending_verification') {
          await authApi.sendVerificationEmail();
        }
        navigate(response.data.status === 'pending_verification'
          ? '/verify-email'
          : '/dashboard', { replace: true });
      }
    } finally {
      setIsPending(false);
    }
  };

  return (
    <div style={{ width: "100%", maxWidth: "400px", margin: "0 auto" }}>
      <form onSubmit={handleSubmit}>
        <Card
          color="white"
          padding="lg"
          fullWidth
          header={<span>Create an EduSys Account</span>}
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
