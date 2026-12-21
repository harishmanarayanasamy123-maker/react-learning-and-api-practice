
import { useEffect, useState } from "react";

function DeletePost() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deletingId, setDeletingId] = useState(null);
  const [message, setMessage] = useState("");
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

  // DELETE - Remove selected post
  const deletePost = async (id) => {
    const confirmDelete = window.confirm(
      `Are you sure you want to delete Post ID ${id}?`
    );

    if (!confirmDelete) return;

    try {
      setDeletingId(id);
      setMessage("");
      setError("");

      const response = await fetch(
        `https://jsonplaceholder.typicode.com/posts/${id}`,
        {
          method: "DELETE"
        }
      );

      if (!response.ok) {
        throw new Error("Failed to delete post");
      }

      setPosts((previousPosts) =>
        previousPosts.filter((post) => post.id !== id)
      );

      setMessage(`Post ID ${id} deleted successfully!`);

    } catch (err) {
      setError(err.message);
    } finally {
      setDeletingId(null);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  return (
    <section className="section-card">
      <h2>🗑️ DELETE API - Delete Posts</h2>
      <p className="description">
        Select a post and delete it using its ID.
      </p>

      <button
        className="primary-btn"
        onClick={fetchPosts}
        disabled={loading}
      >
        🔄 Refresh Posts
      </button>

      {message && <p className="success-message">{message}</p>}
      {error && <p className="error-message">{error}</p>}

      {loading ? (
        <p>Loading posts...</p>
      ) : (
        <div className="posts-grid">
          {posts.map((post) => (
            <div className="post-card" key={post.id}>
              <span className="post-id">Post #{post.id}</span>

              <h3>{post.title}</h3>
              <p>{post.body}</p>

              <button
                className="delete-btn"
                onClick={() => deletePost(post.id)}
                disabled={deletingId === post.id}
              >
                {deletingId === post.id
                  ? "Deleting..."
                  : "🗑️ Delete Post"}
              </button>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

export default DeletePost;

