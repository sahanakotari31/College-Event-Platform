import { useState } from "react";

function Auth({ onBack, onAdminLogin, onStudentLogin }) {
  const [isLogin, setIsLogin] = useState(true);
  const [isAdmin, setIsAdmin] = useState(false);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [studentId, setStudentId] = useState("");

  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("Please wait...");

    const url = isAdmin
      ? "http://localhost:5000/api/admin/login"
      : isLogin
        ? "http://localhost:5000/api/auth/login"
        : "http://localhost:5000/api/auth/register";

    const data = isAdmin || isLogin
      ? { email, password }
      : { name, email, password, studentId };

    try {
      const response = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(data)
      });

      const result = await response.json();

      if (!response.ok) {
        setMessage(result.message);
        return;
      }

      if (isAdmin) {
        onAdminLogin(result.admin, result.token);
        return;
      }

      if (isLogin) {
  onStudentLogin(result.student, result.token);
  return;
} else {
  setMessage(result.message);
}

    } catch (error) {
      setMessage("Cannot connect to server. Please try again.");
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-box">

        <button type="button" onClick={onBack}>
          ← Back to Home
        </button>

        <h2>
          {isAdmin
            ? "Admin Login"
            : isLogin
              ? "Student Login"
              : "Student Registration"}
        </h2>

        <form onSubmit={handleSubmit}>

          {!isAdmin && !isLogin && (
            <input
              type="text"
              placeholder="Full Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          )}

          <input
            type="email"
            placeholder="Email Address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          {!isAdmin && !isLogin && (
            <input
              type="text"
              placeholder="Student ID"
              value={studentId}
              onChange={(e) => setStudentId(e.target.value)}
              required
            />
          )}

          <button type="submit">
            {isAdmin ? "Admin Login" : isLogin ? "Login" : "Register"}
          </button>
        </form>

        <p>{message}</p>

        {!isAdmin && (
          <p>
            {isLogin
              ? "Don't have an account?"
              : "Already have an account?"}

            <span onClick={() => {
              setIsLogin(!isLogin);
              setMessage("");
            }}>
              {isLogin ? " Register" : " Login"}
            </span>
          </p>
        )}

        <p>
          <span onClick={() => {
            setIsAdmin(!isAdmin);
            setIsLogin(true);
            setMessage("");
          }}>
            {isAdmin ? "Student Login" : "Admin Login"}
          </span>
        </p>

      </div>
    </div>
  );
}

export default Auth;