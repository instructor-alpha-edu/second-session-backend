import DummyService from "../services/dummyService.js";

class PostController {
  async getAllPosts(req, res) {
    try {
      const posts = await DummyService.getAllPosts();
      const tags = await DummyService.getAllTags();

      res.json({ posts, tags });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  async getPostById(req, res) {
    try {
      const { id } = req.params;

      const post = await DummyService.getPostById(+id);
      res.json(post);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }
}

export default new PostController();
