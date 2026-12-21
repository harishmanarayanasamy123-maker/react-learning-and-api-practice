
import { useState } from "react";

function PostPost() {
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const createPost = async (event) => {
    event.preventDefault();

    if (!title.trim() || !body.trim()) {
      setError("Please enter both title and body.");
      setMessage("");
      return;
    }

    try {
      setLoading(true);
      setError("");
      setMessage("");

      const response = await fetch(
        "https://jsonplaceholder.typicode.com/posts",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            title: title,
            body: body,
            userId: 1
          })
        }
      );

      if (!response.ok) {
        throw new Error("Unable to create post");
      }

      const data = await response.json();

      setMessage(
        `Post created successfully! New Post ID: ${data.id}`
      );

      setTitle("");
      setBody("");

    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="section-card">
      <h2>➕ POST API - Create Post</h2>
      <p className="description">
        Create a new post using the POST method.
      </p>

      <form onSubmit={createPost} className="api-form">
        <label>Post Title</label>
        <input
          type="text"
          placeholder="Enter post title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <label>Post Description</label>
        <textarea
          placeholder="Enter post description"
          value={body}
          onChange={(e) => setBody(e.target.value)}
          rows="5"
        />

        <button
          type="submit"
          className="primary-btn"
          disabled={loading}
        >
          {loading ? "Creating..." : "Create Post"}
        </button>
      </form>

      {message && <p className="success-message">{message}</p>}
      {error && <p className="error-message">{error}</p>}
    </section>
  );
}

export default PostPost;

