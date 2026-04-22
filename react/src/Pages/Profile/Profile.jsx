
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Header from "../../Components/Header";
import "../Profile/Profile.css";

function ProfilePage() {
  const [formType, setFormType] = useState("profile");
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [isEditing, setIsEditing] = useState(false);
  const [editedUsername, setEditedUsername] = useState("");
  const [editedEmail, setEditedEmail] = useState("");
  const [profilePhoto, setProfilePhoto] = useState(null);
  const [photoPreview, setPhotoPreview] = useState(null);
  const navigate = useNavigate();
  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmNewPassword, setConfirmNewPassword] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [passwordChanged, setPasswordChanged] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/login");
      return;
    }

    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      try {
        const user = JSON.parse(storedUser);
        setUsername(user.username);
        setEmail(user.email);
        setEditedUsername(user.username);
        setEditedEmail(user.email);
        setPhotoPreview(user.profilePhoto); // Set initial photo preview
      } catch (error) {
        console.error("Ошибка при анализе пользовательских данных:", error);
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        navigate("/login");
      }
    } else {
      localStorage.removeItem("token");
      navigate("/login");
    }
  }, [navigate]);

  const handlePhotoChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) { // 5MB limit
        setError("Размер файла не должен превышать 5MB");
        return;
      }
      if (!file.type.startsWith('image/')) {
        setError("Пожалуйста, загрузите изображение");
        return;
      }
      setProfilePhoto(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setPhotoPreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleEditProfile = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem("token");
      const formData = new FormData();
      formData.append('username', editedUsername);
      formData.append('email', editedEmail);
      if (profilePhoto) {
        formData.append('profilePhoto', profilePhoto);
      }

      const response = await fetch("/uploads/update-profile", {
        method: "PUT",
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: formData,
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Ошибка при обновлении профиля.");
      }

      setUsername(data.username);
      setEmail(data.email);
      setIsEditing(false);
      setMessage("Профиль успешно обновлен!");
      setError("");
      setPhotoPreview(data.profilePhoto);

      // Update local storage
      const updatedUser = {
        ...JSON.parse(localStorage.getItem("user")),
        username: data.username,
        email: data.email,
        profilePhoto: data.profilePhoto
      };
      localStorage.setItem("user", JSON.stringify(updatedUser));
    } catch (err) {
      console.error("Ошибка при обновлении профиля:", err);
      setError(err.message || "Произошла ошибка при обновлении профиля.");
      setMessage("");
    }
  };

  const handleChangePassword = async (e) => {
    e.preventDefault();

    if (!oldPassword || !newPassword || !confirmNewPassword) {
      setError("Все поля обязательны для заполнения.");
      setMessage("");
      return;
    }
    if (newPassword !== confirmNewPassword) {
      setError("Новый пароль и подтверждение не совпадают.");
      setMessage("");
      return;
    }
    try {
      const token = localStorage.getItem("token");

      if (!token) {
        setError("Вы не авторизованы.");
        setMessage("");
        return;
      }
      const response = await fetch("/api/me/change-password", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          oldPassword: oldPassword,
          newPassword: newPassword,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Ошибка при смене пароля.");
      }
      setMessage("Пароль успешно изменен!");
      setError("");
      setOldPassword("");
      setNewPassword("");
      setConfirmNewPassword("");
      setPasswordChanged(true);
    } catch (err) {
      console.error("Ошибка при смене пароля:", err);
      setError(err.message || "Произошла ошибка при смене пароля.");
      setMessage("");
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  const showChangePasswordForm = () => {
    setFormType("changePassword");
    setPasswordChanged(false);
    setMessage("");
  };

  const showProfileForm = () => {
    setFormType("profile");
    setPasswordChanged(false);
    setMessage("");
  };

  return (
    <>
      <Header />
      <div className="profile-page">
        {formType === "profile" && (
          <div className="profile-container">
            <div className="profile-header">
              <div className="profile-avatar">
                {photoPreview ? (
                  <img src={photoPreview} alt="Profile" className="profile-photo" />
                ) : (
                  <i className="fas fa-user-circle"></i>
                )}
                {isEditing && (
                  <div className="photo-upload">
                    <label htmlFor="photo-upload" className="photo-upload-label">
                      <i className="fas fa-camera"></i>
                    </label>
                    <input
                      type="file"
                      id="photo-upload"
                      accept="image/*"
                      onChange={handlePhotoChange}
                      className="photo-upload-input"
                    />
                  </div>
                )}
              </div>
              {!isEditing ? (
                <div className="profile-info-display">
                  <h2>{username}</h2>
                  <p className="email-display">{email}</p>
                </div>
              ) : (
                <form onSubmit={handleEditProfile} className="profile-edit-form">
                  <input
                    type="text"
                    value={editedUsername}
                    onChange={(e) => setEditedUsername(e.target.value)}
                    className="profile-input"
                    placeholder="Имя пользователя"
                  />
                  <input
                    type="email"
                    value={editedEmail}
                    onChange={(e) => setEditedEmail(e.target.value)}
                    className="profile-input"
                    placeholder="Email"
                  />
                  <div className="profile-edit-actions">
                    <button type="submit" className="save-button">
                      <i className="fas fa-save"></i> Сохранить
                    </button>
                    <button
                      type="button"
                      className="cancel-button"
                      onClick={() => {
                        setIsEditing(false);
                        setEditedUsername(username);
                        setEditedEmail(email);
                        setPhotoPreview(JSON.parse(localStorage.getItem("user"))?.profilePhoto || null);
                      }}
                    >
                      <i className="fas fa-times"></i> Отмена
                    </button>
                  </div>
                </form>
              )}
            </div>

            {!isEditing && (
              <div className="profile-actions">
                <button
                  className="edit-button"
                  onClick={() => setIsEditing(true)}
                >
                  <i className="fas fa-edit"></i> Редактировать профиль
                </button>
                <button
                  className="change-password-button"
                  onClick={showChangePasswordForm}
                >
                  <i className="fas fa-key"></i> Сменить пароль
                </button>
                <button className="logout-button" onClick={handleLogout}>
                  <i className="fas fa-sign-out-alt"></i> Выйти
                </button>
              </div>
            )}

            {message && <div className="success-message">{message}</div>}
            {error && <div className="error-message">{error}</div>}
          </div>
        )}

        {formType === "changePassword" && !passwordChanged && (
          <div className="profile-container">
            <form onSubmit={handleChangePassword}>
              <div className="profile-header">
                <h2>Смена пароля</h2>
              </div>
              {error && <div className="error-message">{error}</div>}
              {message && <div className="success-message">{message}</div>}
              <div className="profile-content">
                <div className="form-group">
                  <label htmlFor="oldPassword">Старый пароль:</label>
                  <input
                    type="password"
                    id="oldPassword"
                    value={oldPassword}
                    onChange={(e) => setOldPassword(e.target.value)}
                    className="form-control"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="newPassword">Новый пароль:</label>
                  <input
                    type="password"
                    id="newPassword"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    className="form-control"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="confirmNewPassword">
                    Подтвердите новый пароль:
                  </label>
                  <input
                    type="password"
                    id="confirmNewPassword"
                    value={confirmNewPassword}
                    onChange={(e) => setConfirmNewPassword(e.target.value)}
                    className="form-control"
                  />
                </div>
              </div>
              <div className="profile-actions">
                <button type="submit" className="change-password-button">
                  <i className="fas fa-key"></i> Сменить пароль
                </button>
                <button
                  type="button"
                  className="back-button"
                  onClick={showProfileForm}
                >
                  <i className="fas fa-arrow-left"></i> Назад
                </button>
              </div>
            </form>
          </div>
        )}

        {formType === "changePassword" && passwordChanged && (
          <div className="profile-container">
            <div className="success-message">{message}</div>
            <button className="back-button" onClick={showProfileForm}>
              <i className="fas fa-arrow-left"></i> Вернуться в профиль
            </button>
          </div>
        )}
      </div>
    </>
  );
}

export default ProfilePage;
