import { useState, useEffect, type FormEvent } from "react";
import { toast } from "sonner";
import { Button } from "../components/Button";
import { Card } from "../components/Card";
import { Input } from "../components/Input";
import { Mail, Lock } from "lucide-react";
import { Link, useNavigate, useLocation } from "react-router";
import { authCredentialsSchema, type LoginDTO } from "@saas/shared";
import { authApi } from "../api/auth.api";
import { useAuth } from "../context/AuthContext";

type FieldName = "email" | "password";
type FieldErrors = Partial<Record<FieldName, string>>;

const Login = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { setUser } = useAuth();

  const [values, setValues] = useState({ email: "", password: "" });
  const [isPending, setIsPending] = useState(false);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [touched, setTouched] = useState<Partial<Record<FieldName, boolean>>>({});

  const from = (location.state as { from?: { pathname: string } })?.from?.pathname || "/dashboard";

  const validateField = (field: FieldName, value: string) => {
    const fieldSchema = authCredentialsSchema.shape[field];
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

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setTouched({ email: true, password: true });

    const result = authCredentialsSchema.safeParse(values);

    if (!result.success) {
      const fieldErrors = result.error.flatten().fieldErrors;
      setErrors({
        email: fieldErrors.email?.[0],
        password: fieldErrors.password?.[0],
      });
      return;
    }

    const payload: LoginDTO = result.data;
    setIsPending(true);
    try {
      const response = await authApi.login(payload);

      if (response.success && response.data) {
        setUser(response.data);
        toast.success(response.message || "Signed in successfully!");
        navigate(from, { replace: true });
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
          header={<span>Sign In to EduSys</span>}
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
