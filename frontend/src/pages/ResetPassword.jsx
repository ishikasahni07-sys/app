import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import API from "../services/api";
import toast from "react-hot-toast";
import Input from "../components/Input";
import Button from "../components/Button";
import Card from "../components/Card";

export default function ResetPassword() {
  const [password, setPassword] = useState("");
  const { state } = useLocation();
  const navigate = useNavigate();

  const email = state?.email;

  const handleReset = async () => {
    try {
      await API.post("/auth/reset-password", { email, password });
      toast.success("Password updated");
      navigate("/login");
    } catch (err) {
      toast.error(err.response?.data?.message);
    }
  };

  return (
    <div className="flex justify-center items-center h-screen">
      <Card>
        <h2 className="text-xl mb-4 text-center">Reset Password</h2>

        <Input
          type="password"
          placeholder="Enter new password"
          onChange={(e) => setPassword(e.target.value)}
        />

        <div className="mt-4">
          <Button onClick={handleReset}>Reset Password</Button>
        </div>
      </Card>
    </div>
  );
}