import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const LoginPage = () => {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setError("");

    if (!email.trim() || !password.trim()) {
      setError("Please enter email and password.");
      return;
    }

    try {
      await login(email, password);
      navigate("/");
    } catch (err: any) {
      setError(err.response?.data?.message || err.message || "Login failed.");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 px-4">
      <div className="w-full max-w-md bg-white rounded-2xl border border-slate-200 shadow-sm p-8">
        <h1 className="text-2xl font-bold text-slate-900">Login</h1>
        <p className="text-slate-600 mt-1">Track your job search in one place.</p>

        {error && <div className="mt-4 p-3 rounded-lg bg-red-50 text-red-700">{error}</div>}

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <label className="block space-y-1">
            <span className="text-sm font-medium">Email</span>
            <input type="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="Enter your email" className="w-full border rounded-lg px-3 py-2" />
          </label>

          <label className="block space-y-1">
            <span className="text-sm font-medium">Password</span>
            <input type="password" value={password} onChange={(event) => setPassword(event.target.value)} placeholder="Enter your password" className="w-full border rounded-lg px-3 py-2" />
          </label>

          <button type="submit" className="w-full px-5 py-2 rounded-lg bg-slate-900 text-white hover:bg-slate-700">Login</button>
        </form>

        <p className="mt-4 text-sm text-slate-600">
          New here? <Link className="font-medium text-slate-900 underline" to="/register">Create an account</Link>
        </p>
      </div>
    </div>
  );
};

export default LoginPage;
