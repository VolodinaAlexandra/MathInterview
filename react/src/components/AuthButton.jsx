import React, { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import "../components/Styles/AuthButton.css";
function AuthButton() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      setIsLoggedIn(true);
    } else {
      setIsLoggedIn(false);
    }
  }, []);

  const handleLoginClick = () => {
    navigate("/login");
  };
  const handleProfileClick = () => {
    navigate("/profile");
  };

  return (
    <>
      {isLoggedIn ? (
        <>
          <button className="auth-button" onClick={handleProfileClick}>
            Профиль
          </button>
        </>
      ) : (
        <button className="auth-button" onClick={handleLoginClick}>
          Войти
        </button>
      )}
    </>
  );
}
export default AuthButton;
