
import { useEffect, useState } from "react";

function GetPosts() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchPosts = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(
        "https://jsonplaceholder.typicode.com/posts"
      );

      if (!response.ok) {
        throw new Error("Failed to fetch posts");
      }

      const data = await response.json();
      setPosts(data);

    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  return (
    <section className="section-card">
      <h2>📖 GET API - Fetch Posts</h2>
      <p className="description">
        Retrieve posts from JSONPlaceholder.
      </p>

      <button
        className="primary-btn"
        onClick={fetchPosts}
        disabled={loading}
      >
        🔄 Refresh Posts
      </button>

      {loading && <p>Loading posts...</p>}
      {error && <p className="error-message">{error}</p>}

      <div className="posts-grid">
        {posts.map((post) => (
          <div className="post-card" key={post.id}>
            <span className="post-id">Post #{post.id}</span>
            <h3>{post.title}</h3>
            <p>{post.body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default GetPosts;

