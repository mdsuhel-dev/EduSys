import { useNavigate } from "react-router";
import { toast } from "sonner";
import { Button } from "../components/Button";
import { useAuth } from "../context/AuthContext";
import { authApi } from "../api/auth.api";
import { CloudSnow } from "lucide-react";

const Dashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    toast.success("Logged out successfully");
    navigate("/login", { replace: true });
  };

  const VerifyMail = async () => {
    const result = await authApi.verifyEmail()
    console.log(result)
    
  };

  return (
    <div style={{ padding: "2rem" }}>
      <h1>Home</h1>
      <p>ID: {user?.Id}</p>
      <p>Email: {user?.email}</p>
      <p>Role: {user?.role}</p>
      <p>Status: {user?.status}</p>

      <Button onClick={handleLogout}>Logout</Button>
      <Button onClick={VerifyMail}>Veify Mail</Button>

    </div>
  );
};

export default Dashboard;
