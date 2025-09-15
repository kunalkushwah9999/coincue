// // Yeh file sirf Admin ko dikhegi, jahan se woh updates post kar sakta hai.
// import React, { useState } from 'react';
// import axios from 'axios';

// // Backend server ka URL
// const API_URL = 'http://localhost:5000';

// // Is component ko Dashboard se 2 cheezein milti hain:
// // token: Admin user ka login token
// // fetchUpdates: Naya update post hone ke baad list ko refresh karne wala function
// const AdminPanel = ({ token, fetchUpdates }) => {
//     // State to store what the admin is typing
//     const [title, setTitle] = useState('');
//     const [content, setContent] = useState('');

//     // "Post Update" button dabane par yeh function chalta hai
//     const handleCreate = async () => {
//         // Check karna ki admin ne title aur content dono bhare hain ya nahi
//         if (!title || !content) {
//             alert("Title and Content are required.");
//             return;
//         }
//         try {
//             // Step 1: Backend ke admin route par naya update post karna
//             await axios.post(`${API_URL}/api/admin/updates`, { title, content }, {
//                 headers: { Authorization: `Bearer ${token}` } // Admin ka token bhejna zaroori hai
//             });

//             // Step 2: Safalta par input fields ko saaf karna
//             setTitle('');
//             setContent('');

//             // Step 3: Dashboard ko batana ki naya update aa gaya hai, list refresh karo
//             fetchUpdates();
//             alert("Update posted successfully!");
//         } catch (error) {
//             // Agar user admin nahi hai ya koi aur error aata hai
//             alert("Failed to post update. Only admins can perform this action.");
//             console.error("Update post karne me error:", error);
//         }
//     };
    
//     return (
//         <div className="card admin-panel">
//             <h3>Admin Panel: Post Financial News</h3>
//             <input 
//                 type="text" 
//                 className="input-field"
//                 placeholder="News Title" 
//                 value={title} 
//                 onChange={e => setTitle(e.target.value)}
//             />
//             <textarea 
//                 placeholder="Enter news content here..." 
//                 value={content} 
//                 onChange={e => setContent(e.target.value)}
//             />
//             <button className="button button-primary" onClick={handleCreate}>Post News</button>
//         </div>
//     );
// }

// export default AdminPanel;
import React, { useState } from "react";
import axios from "axios";

const API_URL = "http://localhost:5000";

function AdminPanel({ token, fetchUpdates, updates }) {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  // New update post karna
  const postUpdate = async () => {
    if (!title || !content) {
      alert("Please fill in both title and content.");
      return;
    }

    try {
      await axios.post(
        `${API_URL}/api/admin/updates`,
        { title, content },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      setTitle("");
      setContent("");
      fetchUpdates();
      alert("Update posted!");
    } catch (err) {
      console.error("Error while posting update:", err);
      alert("Failed to post update.");
    }
  };

  // Update delete karna
  const removeUpdate = async (id) => {
    if (!window.confirm("Delete this update?")) return;

    try {
      await axios.delete(`${API_URL}/api/admin/updates/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      fetchUpdates();
      alert("Update deleted!");
    } catch (err) {
      console.error("Error while deleting update:", err);
      alert("Failed to delete update.");
    }
  };

  return (
    <div className="card admin-panel">
      <h3>Admin Panel</h3>
      <p>Create and manage financial news updates</p>

      {/* Create Update Form */}
      <input
        type="text"
        className="input-field"
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <textarea
        className="input-field"
        placeholder="Write update content..."
        value={content}
        onChange={(e) => setContent(e.target.value)}
      />

      <button className="button button-primary" onClick={postUpdate}>
        Post Update
      </button>

      {/* Updates List */}
      <h4 style={{ marginTop: "20px" }}>All Updates</h4>
      {updates && updates.length > 0 ? (
        <ul>
          {updates.map((u) => (
            <li key={u._id} style={{ marginBottom: "10px" }}>
              <strong>{u.title}</strong>: {u.content}
              <button
                className="button button-danger"
                style={{ marginLeft: "10px" }}
                onClick={() => removeUpdate(u._id)}
              >
                Delete
              </button>
            </li>
          ))}
        </ul>
      ) : (
        <p>No updates yet.</p>
      )}
    </div>
  );
}

export default AdminPanel;
