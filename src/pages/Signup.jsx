import { useState } from "react";
import { auth } from "../firebase/firebase";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { createUserProfile, usernameExists } from "../firebase/usersApi";

export default function Signup() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [username, setUsername] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  async function handleSignup(e) {
    e.preventDefault();
    setError("");
    setSuccess("");

    const nameLower = username.toLowerCase();

    if (nameLower === "csj.quant") {
      setError("This username is reserved for admin.");
      return;
    }

    if (!/^[a-z0-9._-]+$/.test(nameLower)) {
      setError("Only lowercase letters, numbers, ., _, - allowed.");
      return;
    }

    if (await usernameExists(nameLower)) {
      setError("Username already taken.");
      return;
    }

    try {
      const userCred = await createUserWithEmailAndPassword(
        auth,
        email,
        password
      );

      await createUserProfile(
        userCred.user.uid,
        email,
        nameLower
      );

      setSuccess("Account created! You can now log in.");
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div className="auth-container">
      <h2>Create Account</h2>

      <form onSubmit={handleSignup}>
        <input
          type="email"
          placeholder="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="password (min 6 chars)"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <input
          type="text"
          placeholder="username (lowercase only)"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
        />

        <button type="submit">Sign Up</button>
      </form>

      {error && <p className="error">{error}</p>}
      {success && <p className="success">{success}</p>}
    </div>
  );
}
