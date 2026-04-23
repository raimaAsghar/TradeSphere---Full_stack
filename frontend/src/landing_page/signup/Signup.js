import React, { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { authRequest } from "../../api/auth";

function Signup() {
  const [searchParams] = useSearchParams();

  const [email, setEmail] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const flashMessage = searchParams.get("flash");

  const handleSignup = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await authRequest("/auth/signup", {
        method: "POST",
        body: JSON.stringify({
          email,
          username,
          password,
        }),
      });
      window.location.href = "http://localhost:3001";
    } catch (error) {
      alert(error.message || "Server error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-12 col-md-6 col-lg-5">
          <h1>Create Account</h1>
          {flashMessage && <div className="alert alert-warning">{flashMessage}</div>}
          <p className="mb-4">
            Signup to access your dashboard and start managing your account.
          </p>

          <form onSubmit={handleSignup}>
            <div className="mb-3">
              <input
                type="email"
                className="form-control"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            <div className="mb-3">
              <input
                type="text"
                className="form-control"
                placeholder="Username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
              />
            </div>

            <div className="mb-3">
              <input
                type="password"
                className="form-control"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            <button className="btn btn-primary w-100" type="submit" disabled={loading}>
              {loading ? "Creating account..." : "Signup"}
            </button>
          </form>
        </div>
      </div>
    </div>
    
  );
}

export default Signup;