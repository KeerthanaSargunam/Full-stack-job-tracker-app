import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const RegisterPage = () => {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setError("");

    if (!name.trim() || !email.trim() || !password.trim()) {
      setError("Please enter name, email, and password.");
      return;
    }

    if (password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }

    try {
      await register(name, email, password);
      navigate("/");
    } catch (err: any) {
      setError(err.response?.data?.message || err.message || "Registration failed.");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 px-4">
      <div className="w-full max-w-md bg-white rounded-2xl border border-slate-200 shadow-sm p-8">
        <h1 className="text-2xl font-bold text-slate-900">Create Account</h1>
        <p className="text-slate-600 mt-1">Start organizing your job applications.</p>

        {error && <div className="mt-4 p-3 rounded-lg bg-red-50 text-red-700">{error}</div>}

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <label className="block space-y-1">
            <span className="text-sm font-medium">Name</span>
            <input value={name} onChange={(event) => setName(event.target.value)} placeholder="Enter your name" className="w-full border rounded-lg px-3 py-2" />
          </label>

          <label className="block space-y-1">
            <span className="text-sm font-medium">Email</span>
            <input type="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="Enter your email" className="w-full border rounded-lg px-3 py-2" />
          </label>

          <label className="block space-y-1">
            <span className="text-sm font-medium">Password</span>
            <input type="password" value={password} onChange={(event) => setPassword(event.target.value)} placeholder="Minimum 6 characters" className="w-full border rounded-lg px-3 py-2" />
          </label>

          <button type="submit" className="w-full px-5 py-2 rounded-lg bg-slate-900 text-white hover:bg-slate-700">Register</button>
        </form>

        <p className="mt-4 text-sm text-slate-600">
          Already have an account? <Link className="font-medium text-slate-900 underline" to="/login">Login</Link>
        </p>
      </div>
    </div>
  );
};

export default RegisterPage;
