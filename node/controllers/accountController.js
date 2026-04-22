import bcrypt from 'bcryptjs';
import { client } from '../models/db.js';
import jwt from 'jsonwebtoken';
import { Resend } from 'resend';

const JWT_SECRET = "SigmaSolve5f3ade751d3c031910e4b7b4453c14563199e235b273389e2cfcd35f8861740e";
const FRONTEND_URL = "http://localhost:8000/api/me";
const resend = new Resend('re_9ZbPwuAT_KwuEEKc7nZd3uk9C6Ug758Qc');


export const ChangePassword = async (req, res) => {
    try {
      const { oldPassword, newPassword } = req.body;
      const userId = req.user.userId;

      if (!oldPassword || !newPassword) {
          return res.status(400).json({ message: "Все поля обязательны" });
      }

      const userQuery = await client.query("SELECT password FROM accounts WHERE user_id = $1", [userId]);
      if (userQuery.rows.length === 0) {
          return res.status(404).json({ message: "Пользователь не найден" });
      }

      const user = userQuery.rows[0];

      const isMatch = await bcrypt.compare(oldPassword, user.password);
      if (!isMatch) {
          return res.status(400).json({ message: "Неверный старый пароль" });
      }

      if (newPassword.length < 8 || !/\d/.test(newPassword) || !/[a-zA-Z]/.test(newPassword)) {
          return res.status(400).json({
              message: "Пароль должен содержать минимум 8 символов, хотя бы 1 букву и 1 цифру",
          });
      }

      const hashedNewPassword = await bcrypt.hash(newPassword, 10);

      await client.query("UPDATE accounts SET password = $1 WHERE user_id = $2", [hashedNewPassword, userId]);

      res.json({ message: "Пароль успешно изменен" });

    } catch (error) {
      console.error("Ошибка при смене пароля:", error);
      res.status(500).json({ message: "Ошибка сервера" });
  }
};

export const sendVerification = async (req, res) => {
    try {
        const userId = req.user.userId;

        const userQuery = await client.query(
            "SELECT email, verified FROM accounts WHERE user_id = $1",
            [userId]
        );

        if (userQuery.rows.length === 0) {
            return res.status(404).json({ message: "Пользователь не найден" });
        }

        const { email, verified } = userQuery.rows[0];

        if (verified) {
            return res.status(400).json({ message: "Почта уже подтверждена" });
        }

        const token = jwt.sign({ email }, JWT_SECRET, { expiresIn: "1d" });
        const verificationLink = `${FRONTEND_URL}/confirm-email?token=${token}`;

        let htmlTemplate = `<!DOCTYPE html>
<html lang="ru">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Подтверждение почты</title>
    <style>
        body {
            font-family: Arial, sans-serif;
            background-color: #f9f9f9;
            margin: 0;
            padding: 0;
        }
        .container {
            max-width: 600px;
            background: #ffffff;
            margin: 20px auto;
            padding: 20px;
            border-radius: 8px;
            box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);
        }
        .logo {
            text-align: center;
            margin-bottom: 20px;
        }
        .logo img {
            max-width: 150px;
        }
        .content {
            text-align: center;
        }
        .content h1 {
            color: #333;
            font-size: 22px;
        }
        .content p {
            color: #555;
            font-size: 16px;
            line-height: 1.5;
        }
        .button {
            display: inline-block;
            background: #333333;
            color: #ffffff !important;
            padding: 12px 20px;
            font-size: 16px;
            font-weight: bold;
            text-decoration: none;
            border-radius: 5px;
            margin-top: 20px;
        }
        .button:hover {
            background: #222222;
        }
        .footer {
            margin-top: 30px;
            font-size: 12px;
            color: #777;
            text-align: center;
        }
        .footer a {
            color: #555555 !important;
            text-decoration: none;
        }
        .footer a:hover {
            text-decoration: underline;
        }
    </style>
</head>
<body>
    <div class="container">
        <div class="logo">
            <img src="https://i.postimg.cc/0yZvsjRm/logo.jpg" alt="Logo">
        </div>
        <div class="content">
            <h1>Здравствуйте!</h1>
            <p>Вы указали эту электронную почту в профиле MathInterview. Пожалуйста, подтвердите её, чтобы защитить свой аккаунт.</p>
            <a href="${verificationLink}" class="button">Подтвердить почту</a>
        </div>
        <div class="footer">
            <p>Вы получили это письмо, потому что зарегистрировались на нашем сайте. Если это были не вы, проигнорируйте письмо.</p>
            <p><a href="#">Политика конфиденциальности</a> | <a href="#">Отписаться от рассылки</a></p>
        </div>
    </div>
</body>
</html>`;

        await resend.emails.send({
            from: "info@mathinterview.online",
            to: email,
            subject: "Подтверждение почты",
            html: htmlTemplate
        });

        res.json({ message: "Ссылка для подтверждения отправлена на почту" });
    } catch (error) {
        console.error("Ошибка при отправке письма:", error);
        res.status(500).json({ message: "Ошибка сервера" });
    }
};


export const confirmEmail = async (req, res) => {
    try {
        const { token } = req.query;

        if (!token) {
            return res.status(400).json({ message: "Отсутствует токен" });
        }

        let decoded;
        try {
            decoded = jwt.verify(token, JWT_SECRET);
        } catch (err) {
            return res.status(401).json({ message: "Неверный или истекший токен" });
        }

        const emailFromToken = decoded.email;

        const userId = req.user?.userId;
        if (!userId) {
            return res.status(401).json({ message: "Пользователь не авторизован" });
        }

        const userQuery = await client.query(
            "SELECT email FROM accounts WHERE user_id = $1",
            [userId]
        );

        if (userQuery.rows.length === 0) {
            return res.status(404).json({ message: "Пользователь не найден" });
        }

        const emailFromDB = userQuery.rows[0].email;

        if (emailFromToken !== emailFromDB) {
            return res.status(403).json({ message: "Токен не принадлежит текущему пользователю" });
        }

        const updateQuery = await client.query(
            "UPDATE accounts SET verified = true WHERE email = $1 AND verified = false RETURNING *",
            [emailFromToken]
        );

        if (updateQuery.rowCount === 0) {
            return res.status(400).json({ message: "Почта уже подтверждена или пользователь не найден" });
        }

        res.json({ message: "Почта успешно подтверждена!" });
    } catch (error) {
        console.error("Ошибка при подтверждении почты:", error);
        res.status(500).json({ message: "Ошибка сервера" });
    }
};

