import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";

const API_BASE = "http://localhost:5000/api/users";

const EditUser = () => {
  const { id } = useParams();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const navigate = useNavigate();

  const fetchUser = async () => {
    try {
      const token = localStorage.getItem("token");
      const res = await axios.get(`${API_BASE}/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setName(res.data.name);
      setEmail(res.data.email);
    } catch (err) {
      console.error("Error fetching user:", err);
    }
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem("token");
      await axios.put(
        `${API_BASE}/update/${id}`,
        { name, email },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      alert("User updated successfully!");
      navigate("/users");
    } catch (err) {
      console.error("Error updating user:", err);
      alert("Failed to update user");
    }
  };

  useEffect(() => {
    fetchUser();
  }, [id]);

  return (
    <div className="ui container">
      <h2 className="ui header">Edit User</h2>
      <form className="ui form" onSubmit={handleUpdate}>
        <div className="field">
          <label>Name</label>
          <input value={name} onChange={(e) => setName(e.target.value)} required />
        </div>
        <div className="field">
          <label>Email</label>
          <input value={email} onChange={(e) => setEmail(e.target.value)} required />
        </div>
        <button className="ui blue button" type="submit">
          Update
        </button>
        <button className="ui button" type="button" onClick={() => navigate("/users")}>
          Cancel
        </button>
      </form>
    </div>
  );
};

export default EditUser;
