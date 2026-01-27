import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();


  const token = btoa(`${username.trim()}:${password.trim()}`);

    try {
      const res = await fetch("http://localhost:8080/accounts", {
        headers: {
          Authorization: `Basic ${token}`
        }
      });
         if (res.status === 401) {
             setError("Invalid username or password");
             return;
           }

      if (!res.ok) {
        throw new Error("Invalid credentials");
      }


     localStorage.setItem("auth", token);
     localStorage.setItem("username", username);


     window.location.href = "/";

    } catch (err) {
      setError("Login failed. Please check credentials or server.");
    }
  };

  return (
    <>
   <div className="login-page">

    <div className="container d-flex justify-content-center align-items-center vh-100">

      <div className="card shadow-sm p-4" style={{ width: "360px" }}>
            <h3 className="text-center fw-bold  text-primary mb-4">
                                  Secure Bank Pvt Ltd
                                </h3>

        <h4 className="text-center mb-3">Admin Login</h4>

        {error && (
          <div className="alert alert-danger">
            {error}
          </div>
        )}

        <form onSubmit={handleLogin}>
          <input
            className="form-control mb-3"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />

          <input
            type="password"
            className="form-control mb-3"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button className="btn btn-primary w-100" type="submit">
            Login
          </button>
        </form>
      </div>

    </div>
<footer className="login-footer">
      © {new Date().getFullYear()} Secure Bank Pvt Ltd. All rights reserved.
    </footer>

    </div>
    </>
  );
}

export default Login;
