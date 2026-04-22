import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import API from "../services/api";
import Input from "../components/Input";
import Button from "../components/Button";
import Card from "../components/Card";
import toast from "react-hot-toast";

export default function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleLogin = async () => {
    try {
      setLoading(true);
      const res = await API.post("/auth/login", form);
      localStorage.setItem("token", res.data.token);
      toast.success("Welcome back!");
      navigate("/dashboard");
    } catch (err) {
      toast.error(err.response?.data?.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center h-screen">
      <Card>
        <h2 className="text-2xl font-bold text-center mb-6">Login</h2>

        <div className="space-y-4">
          <Input name="email" placeholder="Email" onChange={handleChange} />
          <Input type="password" name="password" placeholder="Password" onChange={handleChange} />

          <Button onClick={handleLogin} loading={loading}>
            Login
          </Button>

          <div className="flex justify-between text-sm text-gray-300">
            <Link to="/forgot" className="hover:text-blue-400">
              Forgot password?
            </Link>
            <Link to="/" className="hover:text-blue-400">
              Create account
            </Link>
          </div>
        </div>
      </Card>
    </div>
  );
}