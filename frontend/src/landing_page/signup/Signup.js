import { useState } from "react";
import axios from "axios";
import { API, DASHBOARD_URL } from "../../config";

function Signup() {
  const [isLogin, setIsLogin] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post(
        `${API}/allHoldings`,
        form,
        { withCredentials: true }
      );
      window.location.href =DASHBOARD_URL; // go to dashboard
    } catch (err) {
      setError(err.response?.data?.message || "Something went wrong");
    }
  };

  return (
    <div className="container p-5" style={{ maxWidth: "450px" }}>
      <h2>{isLogin ? "Login" : "Sign up"}</h2>
      <form onSubmit={handleSubmit}>
        {!isLogin && (
          <input className="form-control mb-3" name="name" placeholder="Name"
            onChange={handleChange} required />
        )}
        <input className="form-control mb-3" type="email" name="email"
          placeholder="Email" onChange={handleChange} required />
        <input className="form-control mb-3" type="password" name="password"
          placeholder="Password" onChange={handleChange} required />
        {error && <p className="text-danger">{error}</p>}
        <button className="btn btn-primary w-100">
          {isLogin ? "Login" : "Sign up"}
        </button>
      </form>
      <p style={{ cursor: "pointer" }} onClick={() => setIsLogin(!isLogin)}>
        {isLogin ? "New user? Sign up" : "Already have an account? Login"}
      </p>
    </div>
  );
}

export default Signup;