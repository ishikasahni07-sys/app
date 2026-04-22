import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import API from "../services/api";
import Input from "../components/Input";
import Button from "../components/Button";
import Card from "../components/Card";
import toast from "react-hot-toast";

export default function VerifyOTP() {
  const [otp, setOtp] = useState("");
  const [loading, setLoading] = useState(false);

  const { state } = useLocation();
  const navigate = useNavigate();

  const email = state?.email;

  const handleVerify = async () => {
    try {
      setLoading(true);
      await API.post("/auth/verify-otp", { email, otp });
      toast.success("Account verified");
      navigate("/login");
    } catch (err) {
      toast.error(err.response?.data?.message);
    } finally {
      setLoading(false);
    }
  };

  const resendOTP = async () => {
    await API.post("/auth/register", { email });
    toast.success("OTP resent");
  };

  if (!email) {
    return (
      <div className="h-screen flex items-center justify-center">
        <p>Invalid access. Please register again.</p>
      </div>
    );
  }

  return (
    <div className="flex items-center justify-center h-screen">
      <Card>
        <h2 className="text-2xl font-bold text-center mb-4">Verify OTP</h2>

        <p className="text-sm text-gray-300 text-center mb-4">
          OTP sent to {email}
        </p>

        <div className="space-y-4">
          <Input
            placeholder="Enter OTP"
            value={otp}
            onChange={(e) => setOtp(e.target.value)}
          />

          <Button onClick={handleVerify} loading={loading}>
            Verify
          </Button>

          <p
            onClick={resendOTP}
            className="text-sm text-blue-400 text-center cursor-pointer"
          >
            Resend OTP
          </p>
        </div>
      </Card>
    </div>
  );
}