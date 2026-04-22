import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { client } from '../models/db.js';
import { Resend } from 'resend';

const resend = new Resend('re_9ZbPwuAT_KwuEEKc7nZd3uk9C6Ug758Qc');
const JWT_SECRET = "SigmaSolve5f3ade751d3c031910e4b7b3353c14463199e235b273389e2cfcd04f8851640e";
const FRONTEND_URL = "http://localhost:8000/api/auth";

export const register = async (req, res) => {
  try {
    const { username, email, password } = req.body;

    if (!username || !email || !password) {
      return res.status(400).json({ message: 'Все поля обязательны' });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({ message: 'Некорректный формат email' });
    }

    if (password.length < 8 || !/\d/.test(password) || !/[a-zA-Z]/.test(password)) {
      return res.status(400).json({ message: 'Пароль должен содержать минимум 8 символов, хотя бы 1 букву и 1 цифру' });
    }

    const existingUser = await client.query(
      'SELECT * FROM accounts WHERE email = $1 OR username = $2',
      [email, username]
    );

    if (existingUser.rows.length > 0) {
      return res.status(400).json({ message: 'Пользователь с таким email или username уже существует' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const query = `INSERT INTO accounts (username, email, password) 
                   VALUES ($1, $2, $3) 
                   RETURNING user_id, username, email, created_at, role, verified;`;
    const values = [username, email, hashedPassword];

    const result = await client.query(query, values);

    res.status(201).json({ message: 'Пользователь успешно зарегистрирован', user: result.rows[0] });
  } catch (error) {
    console.error('Ошибка при регистрации:', error);
    res.status(500).json({ message: 'Ошибка сервера' });
  }
};

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await client.query('SELECT * FROM accounts WHERE email = $1', [email]);
    if (user.rows.length === 0) {
      return res.status(400).json({ message: 'Неверный email или пароль' });
    }

    const isMatch = await bcrypt.compare(password, user.rows[0].password);
    if (!isMatch) {
      return res.status(400).json({ message: 'Неверный email или пароль' });
    }

    const { password: _, ...userWithoutPassword } = user.rows[0];

    const token = jwt.sign(
      { userId: userWithoutPassword.user_id, role: userWithoutPassword.role },
      JWT_SECRET,
      { expiresIn: '1d' }
    );

    res.json({ message: 'Вход выполнен', token, user: userWithoutPassword });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: 'Ошибка сервера' });
  }
};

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

  export const sendResetPasswordEmail = async (req, res) => {
    try {
        const { email } = req.body;
        if (!email) {
            return res.status(400).json({ message: "Email обязателен" });
        }

        const userQuery = await client.query("SELECT user_id FROM accounts WHERE email = $1", [email]);
        if (userQuery.rows.length === 0) {
            return res.status(404).json({ message: "Пользователь не найден" });
        }

        const userId = userQuery.rows[0].user_id;
        const token = jwt.sign({ userId }, JWT_SECRET, { expiresIn: "1h" });

        const resetLink = `${FRONTEND_URL}/reset-password?token=${token}`;

        const emailHtml = `
            <h2>Восстановление пароля</h2>
            <p>Вы запросили сброс пароля. Перейдите по ссылке ниже:</p>
            <a href="${resetLink}" style="display:inline-block;padding:10px 20px;background:#333;color:#fff;text-decoration:none;border-radius:5px;">Сбросить пароль</a>
            <p>Если вы не запрашивали смену пароля, проигнорируйте это письмо.</p>
        `;

        await resend.emails.send({
            from: "info@mathinterview.online",
            to: email,
            subject: "Восстановление пароля",
            html: emailHtml
        });

        res.json({ message: "Ссылка для сброса пароля отправлена на email" });

    } catch (error) {
        console.error("Ошибка при отправке письма сброса пароля:", error);
        res.status(500).json({ message: "Ошибка сервера" });
    }
};

export const resetPassword = async (req, res) => {
  try {
      const { token, newPassword } = req.body;

      if (!token || !newPassword) {
          return res.status(400).json({ message: "Токен и новый пароль обязательны" });
      }

      let decoded;
      try {
          decoded = jwt.verify(token, JWT_SECRET);
      } catch (error) {
          return res.status(400).json({ message: "Неверный или истекший токен" });
      }

      const userId = decoded.userId;

      if (newPassword.length < 8 || !/\d/.test(newPassword) || !/[a-zA-Z]/.test(newPassword)) {
          return res.status(400).json({
              message: "Пароль должен содержать минимум 8 символов, хотя бы 1 букву и 1 цифру",
          });
      }

      const hashedPassword = await bcrypt.hash(newPassword, 10);

      await client.query("UPDATE accounts SET password = $1 WHERE user_id = $2", [hashedPassword, userId]);

      res.json({ message: "Пароль успешно изменен" });

  } catch (error) {
      console.error("Ошибка при сбросе пароля:", error);
      res.status(500).json({ message: "Ошибка сервера" });
  }
};