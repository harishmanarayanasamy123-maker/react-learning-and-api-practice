
import { useState } from "react";

import RegisterForm from "./components/RegisterForm.jsx";
import GetPosts from "./components/GetPosts.jsx";
import PostPost from "./components/PostPost.jsx";
import PatchPost from "./components/PatchPost.jsx";
import DeletePost from "./components/DeletePost.jsx";

function App() {
  const [activeTab, setActiveTab] = useState("register");

  const tabs = [
    { id: "register", label: "📝 Register" },
    { id: "get", label: "📖 GET" },
    { id: "post", label: "➕ POST" },
    { id: "patch", label: "✏️ PATCH" },
    { id: "delete", label: "🗑️ DELETE" }
  ];

  return (
    <div className="app">
      <header className="header">
        <h1>📚 React Learning Hub</h1>
        <p>Registration Form and REST API Practice</p>
      </header>

      <nav className="navigation">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            className={activeTab === tab.id ? "active" : ""}
            onClick={() => setActiveTab(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </nav>

      <main className="main-container">
        {activeTab === "register" && <RegisterForm />}
        {activeTab === "get" && <GetPosts />}
        {activeTab === "post" && <PostPost />}
        {activeTab === "patch" && <PatchPost />}
        {activeTab === "delete" && <DeletePost />}
      </main>

      <footer>
        <p>Made with ❤️ while learning React</p>
      </footer>
    </div>
  );
}

export default App;
