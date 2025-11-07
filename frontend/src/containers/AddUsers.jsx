import React, { useState } from "react";
import axios from "axios";
import { toast } from 'react-toastify';

import { useNavigate } from "react-router-dom";
import api from "../api/axiosInstance";


const AddUser = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
        await api.post( '/register',{ name, email, password });
      toast.success("User added successfully!");
      navigate("/users");
    } catch (err) {
      console.error("Error adding user:", err);
      alert("Failed to add user");
    }
  };

  return (
    <div className="ui container">
      <h2 className="ui header">Add New User</h2>
      <form className="ui form" onSubmit={handleSubmit}>
        <div className="field">
          <label>Name</label>
          <input value={name} onChange={(e) => setName(e.target.value)} required />
        </div>
        <div className="field">
          <label>Email</label>
          <input value={email} onChange={(e) => setEmail(e.target.value)} required />
        </div>
        <div className="field">
          <label>Password</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>
        <button className="ui green button" type="submit">
          Add User
        </button>
        <button className="ui button" type="button" onClick={() => navigate("/users")}>
          Cancel
        </button>
      </form>
    </div>
  );
};

export default AddUser;
