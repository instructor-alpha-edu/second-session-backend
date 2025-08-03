import express from "express";
import PostController from "./controllers/post.controller.js";
import { authMiddleware } from "./middlewares/auth.middleware.js";

const PORT = 6060;
const app = express();
// app.use(authMiddleware); // global middleware

app.get("/posts", PostController.getAllPosts);
app.get("/posts/:id", authMiddleware, PostController.getPostById); // local middleware

app.listen(PORT, () => {
  console.log(`Сервер запущен на http://localhost:${PORT}`);
});
