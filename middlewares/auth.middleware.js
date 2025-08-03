export function authMiddleware(req, res, next) {
  const token = req.headers.authorization;

  if (!token) {
    return res.status(401).json({ message: "Добавьте свой токен!" });
  }

  if (token !== "first-august") {
    return res.status(401).json({ message: "Ваш токен не валидный!" });
  }

  next();
}
