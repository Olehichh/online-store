import { useState } from "react";
import { loginUser } from "../services/api";

export default function LoginPage({ onLoginSuccess }) {
  const [username, setUsername] = useState("emilys");
  const [password, setPassword] = useState("emilyspass");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const userData = await loginUser(username, password);
      onLoginSuccess(userData);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="login-box">
      <h1>Вхід в акаунт</h1>
      <p className="hint">
        Тестові дані DummyJSON: <strong>emilys</strong> /{" "}
        <strong>emilyspass</strong>
      </p>

      <form className="form" onSubmit={handleSubmit}>
        <label>
          Логін
          <input
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />
        </label>

        <label>
          Пароль
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </label>

        {error && <p className="field-error">{error}</p>}

        <button type="submit" className="btn-primary" disabled={loading}>
          {loading ? "Вхід..." : "Увійти"}
        </button>
      </form>
    </section>
  );
}
