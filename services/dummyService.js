import { axiosInstance } from "./axiosService.js";

class DummyService {
  async getAllPosts() {
    try {
      const { data } = await axiosInstance.get("/posts");
      const posts = data.posts
        .filter(item => item.reactions.dislikes < 30)
        .map(post => ({
          id: post.id,
          title: post.title,
          text: post.body,
        }));

      return posts;
    } catch (error) {
      throw new Error("Произошла ошибка при получение всех постов: " + error.message);
    }
  }

  async getAllTags() {
    try {
      const { data } = await axiosInstance.get("/posts/tag-list");
      return data;
    } catch (error) {
      throw new Error("Произошла ошибка при получение всех тегов: " + error.message);
    }
  }

  async getPostById(id) {
    try {
      if (+id > 251) {
        throw new Error("Не был найден пост по такому 'id'");
      }

      const { data } = await axiosInstance.get("/posts/" + id);
      return data;
    } catch (error) {
      throw new Error("Произошла ошибка при получение поста: " + error.message);
    }
  }
}

export default new DummyService();
