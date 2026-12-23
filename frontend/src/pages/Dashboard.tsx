import { useNavigate } from "react-router";
import { toast } from "sonner";
import { Button } from "../components/Button";
import { useAuth } from "../context/AuthContext";
import { authApi } from "../api/auth.api";

const Dashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    toast.success("Logged out successfully");
    navigate("/login", { replace: true });
  };

  const sendVerificationEmail = async () => {
    const response = await authApi.sendVerificationEmail();
    if (response.success) {
      toast.success(response.message || "Verification email sent");
      navigate("/verify-email", { replace: true });
    }
  };

  return (
    <div style={{ padding: "2rem" }}>
      <h1>Home</h1>
      <p>ID: {user?.id}</p>
      <p>Email: {user?.email}</p>
      <p>Role: {user?.role}</p>
      <p>Status: {user?.status}</p>

      <Button onClick={handleLogout}>Logout</Button>
      <Button onClick={sendVerificationEmail}>Verify Email</Button>

    </div>
  );
};

export default Dashboard;
