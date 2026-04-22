import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import Input from "../components/Input";
import Button from "../components/Button";
import Card from "../components/Card";
import toast from "react-hot-toast";

export default function Register() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    mobile: "",
    gender: "",
    state: "",
    pincode: ""
  });

  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async () => {
    try {
      setLoading(true);
      await API.post("/auth/register", form);
      toast.success("OTP sent");
      navigate("/verify", { state: { email: form.email } });
    } catch (err) {
      toast.error(err.response?.data?.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center h-screen">
      <Card>
        <h2 className="text-2xl font-bold text-center mb-4">Create Account</h2>

        <div className="space-y-3">
          <Input name="name" placeholder="Name" onChange={handleChange} />
          <Input name="email" placeholder="Email" onChange={handleChange} />
          <Input type="password" name="password" placeholder="Password" onChange={handleChange} />
          <Input name="mobile" placeholder="Mobile" onChange={handleChange} />
          <Input name="gender" placeholder="Gender" onChange={handleChange} />
          <Input name="state" placeholder="State" onChange={handleChange} />
          <Input name="pincode" placeholder="Pincode" onChange={handleChange} />

          <Button onClick={handleSubmit} loading={loading}>
            Register
          </Button>
        </div>
        <p className="text-sm text-gray-300 text-center">
  Already have an account?{" "}
  <span
    className="text-blue-400 cursor-pointer"
    onClick={() => navigate("/login")}
  >
    Login
  </span>
</p>
      </Card>
      
    </div>
  );
}