import jwt from 'jsonwebtoken';

const JWT_SECRET = "SigmaSolve5f3ade751d3c031910e4b7b3353c14463199e235b273389e2cfcd04f8851640e";

export const authenticateToken = (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader) return res.status(401).json({ message: "Пользователь не авторизован" });

  const token = authHeader.split(" ")[1];

  jwt.verify(token, JWT_SECRET, (err, user) => {
    if (err) return res.status(403).json({ message: "Неверный токен авторизации" });

    req.user = user;
    next();
  });
};

export const authorizeAdmin = (req, res, next) => {
  if (req.user.role !== "admin") {
    return res.status(403).json({ message: "Доступ запрещен. Требуются права администратора" });
  }
  next();
};
