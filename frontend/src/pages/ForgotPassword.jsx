import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import API from "../services/api";
import toast from "react-hot-toast";
import Input from "../components/Input";
import Button from "../components/Button";
import Card from "../components/Card";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const navigate = useNavigate();

  const handleSend = async () => {
    try {
      await API.post("/auth/forgot-password", { email });
      toast.success("OTP sent");
      navigate("/reset-otp", { state: { email } });
    } catch (err) {
      toast.error(err.response?.data?.message);
    }
  };

  return (
    <div className="flex justify-center items-center h-screen">
      <Card>
        <h2 className="text-xl mb-4 text-center">Forgot Password</h2>

        <Input placeholder="Enter your email" onChange={(e) => setEmail(e.target.value)} />

        <div className="mt-4">
          <Button onClick={handleSend}>Send OTP</Button>
        </div>

        <p className="text-sm text-gray-300 text-center mt-4">
          Remember password?{" "}
          <Link to="/login" className="text-blue-400">
            Login
          </Link>
        </p>
      </Card>
    </div>
  );
}