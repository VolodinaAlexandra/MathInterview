import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./LoginPage.css";
import Header from "../../Components/Header";

function LoginPage() {
  const [isSignUpActive, setIsSignUpActive] = useState(false);
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch("api/auth/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          username: username,
          email: email,
          password: password,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Ошибка при регистрации.");
      }

      setMessage("Регистрация прошла успешно!  Теперь войдите.");
      setError("");
      setUsername("");
      setEmail("");
      setPassword("");
      setIsSignUpActive(false);
    } catch (err) {
      console.error("Ошибка при регистрации:", err);
      setError(err.message || "Произошла ошибка при регистрации.");
      setMessage("");
    }
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch("api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: email,
          password: password,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Неверные учетные данные.");
      }

      setMessage("Вход выполнен!");
      setError("");
      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));
      navigate("/profile");
    } catch (err) {
      console.error("Ошибка при входе:", err);
      setError(err.message || "Произошла ошибка при входе.");
      setMessage("");
    }
  };

  return (
    <>
      <Header />
      <div className="login-page-container">
        <div
          className={`container ${isSignUpActive ? "right-panel-active" : ""}`}
          id="container"
        >
          <div className="form-container sign-up-container">
            <form className="form-auth" action="#" onSubmit={handleRegister}>
              <h1 className="h1-auth">Создайте аккаунт</h1>
              <div className="social-container">
                <a href="#" className="social">
                  <i className="fab fa-facebook-f"></i>
                </a>
                <a href="#" className="social">
                  <i className="fab fa-google-plus-g"></i>
                </a>
                <a href="#" className="social">
                  <i className="fab fa-linkedin-in"></i>
                </a>
              </div>
              <span className="span-or">
                или используйте вашу электронную почту
              </span>
              <input
                type="text"
                placeholder="Имя пользователя"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="input-auth"
              />
              <input
                type="email"
                placeholder="Электронная почта"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="input-auth"
              />
              <input
                type="password"
                placeholder="Пароль"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="input-auth"
              />
              <button className="button-auth">Создать аккаунт</button>
              {message && <div style={{ color: "green" }}>{message}</div>}
              {error && <div style={{ color: "red" }}>{error}</div>}
            </form>
          </div>
          <div className="form-container sign-in-container">
            <form className="form-auth" action="#" onSubmit={handleLogin}>
              <h1 className="h1-auth">Войти</h1>
              <div className="social-container">
                <a href="#" className="social">
                  <i className="fab fa-facebook-f"></i>
                </a>
                <a href="#" className="social">
                  <i className="fab fa-google-plus-g"></i>
                </a>
                <a href="#" className="social">
                  <i className="fab fa-linkedin-in"></i>
                </a>
              </div>
              <span className="span-or">или используйте ваш аккаунт</span>
              <input
                type="email"
                placeholder="Электронная почта"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="input-auth"
              />
              <input
                type="password"
                placeholder="Пароль"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="input-auth"
              />
              <a href="#" className="forgot-password">
                Забыли ваш пароль?
              </a>
              <button className="button-auth">Войти</button>
              {message && <div style={{ color: "green" }}>{message}</div>}
              {error && <div style={{ color: "red" }}>{error}</div>}
            </form>
          </div>
          <div className="overlay-container">
            <div className="overlay">
              <div className="overlay-panel overlay-left">
                <h1 className="h1-auth">С возвращением!</h1>
                <p className="p-auth">
                  Чтобы войти в свой аккаунт, нажмите на кнопку ниже
                </p>
                <button
                  className="ghost"
                  id="signIn"
                  onClick={() => setIsSignUpActive(false)}
                >
                  Войти
                </button>
              </div>
              <div className="overlay-panel overlay-right">
                <h1 className="h1-auth">Нет аккаунта?</h1>
                <p className="p-auth">Без проблем, нажмите на кнопку ниже</p>
                <button
                  className="ghost"
                  id="signUp"
                  onClick={() => setIsSignUpActive(true)}
                >
                  Создать аккаунт
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default LoginPage;
