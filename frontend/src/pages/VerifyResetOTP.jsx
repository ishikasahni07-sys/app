import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import API from "../services/api";
import toast from "react-hot-toast";
import Input from "../components/Input";
import Button from "../components/Button";
import Card from "../components/Card";

export default function VerifyResetOTP() {
  const [otp, setOtp] = useState("");
  const { state } = useLocation();
  const navigate = useNavigate();

  const email = state?.email;

  const handleVerify = async () => {
    try {
      await API.post("/auth/verify-reset-otp", { email, otp });
      toast.success("OTP verified");
      navigate("/reset-password", { state: { email } });
    } catch (err) {
      toast.error(err.response?.data?.message);
    }
  };

  return (
    <div className="flex justify-center items-center h-screen">
      <Card>
        <h2 className="text-xl mb-4 text-center">Verify OTP</h2>

        <Input placeholder="Enter OTP" onChange={(e) => setOtp(e.target.value)} />

        <div className="mt-4">
          <Button onClick={handleVerify}>Verify</Button>
        </div>
      </Card>
    </div>
  );
}