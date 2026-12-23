import { Card } from "../components/Card";
// import { Link } from "react-router";
import { Input } from "../components/Input";
import { BadgeCheck } from "lucide-react";
import { Button } from "../components/Button";
import { useState, type ChangeEvent, type FormEvent } from "react";
import { authApi } from "../api/auth.api";
import { useLocation, useNavigate } from "react-router";
import { toast } from "sonner";
import { verifyEmailSchema } from "@saas/shared";
import { useAuth } from "../context/AuthContext";

const VerifyEmail = () => {
    
  const [isPending, setIsPending] = useState(false);
  const [otp, setOtp] = useState({
    otp: "",
  });
  const navigate = useNavigate();
  const { setUser } = useAuth();
  const location = useLocation();
  const from = (location.state as { from?: { pathname: string } })?.from?.pathname || "/dashboard";

  const HandleChange = (event: ChangeEvent<HTMLInputElement>) => {
    setOtp({ otp: event.target.value });
  };
  const HandleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const result = verifyEmailSchema.safeParse(otp);
    if (!result.success) {
      toast.error(result.error.issues[0]?.message || "Invalid OTP");
      return;
    }

    setIsPending(true);
    try {
      const response = await authApi.verifyEmail(result.data);
      if (response.success && response.data) {
        setUser(response.data);
        toast.success(response.message || "Email verified successfully");
        navigate(from, { replace: true });
      }
    } finally {
      setIsPending(false);
    }
  };

  return (
    <div style={{ width: "100%", maxWidth: "400px", margin: "0 auto" }}>
      <Card
        color="white"
        padding="lg"
        fullWidth
        header={<span>Enter OTP</span>}
      >
        <form onSubmit={HandleSubmit}>
          <Input
            name="otp"
            label="OTP"
            type="text"
            placeholder="Enter OTP"
            onChange={HandleChange}
            value={otp.otp}
            leftIcon={<BadgeCheck size={18} />}
            required
            fullWidth
            minLength={6}
            maxLength={6}
          />

          <Button type="submit" fullWidth disabled={isPending}>
          {isPending ? "Verifying..." : "Verify Email"}
          </Button>
        </form>
      </Card>
    </div>
  );
};

export default VerifyEmail;
