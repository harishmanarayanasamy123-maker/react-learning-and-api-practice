
import { useState } from "react";

function PatchPost() {
  const [postId, setPostId] = useState("");
  const [post, setPost] = useState(null);
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // GET - Find existing post
  const searchPost = async (event) => {
    event.preventDefault();

    if (!postId.trim()) {
      setError("Please enter a post ID.");
      return;
    }

    try {
      setLoading(true);
      setError("");
      setMessage("");
      setPost(null);

      const response = await fetch(
        `https://jsonplaceholder.typicode.com/posts/${postId}`
      );

      if (!response.ok) {
        throw new Error("Post not found");
      }

      const data = await response.json();

      if (!data.id) {
        throw new Error("Post not found. Try an ID from 1 to 100.");
      }

      setPost(data);
      setTitle(data.title);
      setBody(data.body);

    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // PATCH - Update existing post
  const updatePost = async (event) => {
    event.preventDefault();

    if (!title.trim() || !body.trim()) {
      setError("Please enter both title and body.");
      return;
    }

    try {
      setLoading(true);
      setError("");
      setMessage("");

      const response = await fetch(
        `https://jsonplaceholder.typicode.com/posts/${post.id}`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            title: title,
            body: body
          })
        }
      );

      if (!response.ok) {
        throw new Error("Failed to update post");
      }

      const data = await response.json();

      setPost(data);
      setMessage(`Post ID ${post.id} updated successfully!`);

    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="section-card">
      <h2>✏️ PATCH API - Update Post</h2>
      <p className="description">
        Search for an existing post and update its details.
      </p>

      <form onSubmit={searchPost} className="api-form">
        <label>Enter Post ID</label>
        <input
          type="number"
          min="1"
          max="100"
          placeholder="Enter ID from 1 to 100"
          value={postId}
          onChange={(e) => setPostId(e.target.value)}
        />

        <button type="submit" className="primary-btn" disabled={loading}>
          Search Post
        </button>
      </form>

      {post && (
        <form onSubmit={updatePost} className="api-form update-form">
          <h3>Post Found: #{post.id}</h3>

          <label>Update Title</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />

          <label>Update Body</label>
          <textarea
            rows="5"
            value={body}
            onChange={(e) => setBody(e.target.value)}
          />

          <button type="submit" className="primary-btn" disabled={loading}>
            {loading ? "Updating..." : "Update Post"}
          </button>
        </form>
      )}

      {message && <p className="success-message">{message}</p>}
      {error && <p className="error-message">{error}</p>}
    </section>
  );
}

export default PatchPost;

