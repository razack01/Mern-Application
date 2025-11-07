import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { toast } from 'react-toastify';
import api from "../api/axiosInstance";


const ListUsers = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const fetchUsers = async () => {
    try {
      const response = await api.get('/allusers');
      setUsers(response.data);
    } catch (err) {
      console.error("Error fetching users:", err);
      setError("Failed to fetch users");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this user?")) {
      try {
        const token = localStorage.getItem("token");
        await api.delete(`/delete/${id}`);
        setUsers(users.filter((user) => user._id !== id));
        toast.success("user deleted successsfully")
      } catch (err) {
        console.error("Error deleting user:", err);
        alert("Failed to delete user");
      }
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  if (loading) return <div className="ui container">Loading users...</div>;
  if (error) return <div className="ui container">{error}</div>;

  return (
    <div className="ui container">
      <h2 className="ui header">User Management</h2>

      <button
        className="ui green button"
        onClick={() => navigate("/users/add")}
        style={{ marginBottom: "1em" }}
      >
        + Add New User
      </button>

      <table className="ui celled table">
        <thead>
          <tr>
            <th>S.No</th>
            <th>Name</th>
            <th>Email</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.length > 0 ? (
            users.map((user, index) => (
              <tr key={user._id || index}>
                <td>{index + 1}</td>
                <td>{user.name || "N/A"}</td>
                <td>{user.email}</td>
                <td>
                  <button
                    className="ui button primary"
                    onClick={() => navigate(`/users/view/${user._id}`)}
                  >
                    View
                  </button>
                  <button
                    className="ui button blue"
                    onClick={() => navigate(`/users/edit/${user._id}`)}
                  >
                    Edit
                  </button>
                  <button
                    className="ui button red"
                    onClick={() => handleDelete(user._id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="4" style={{ textAlign: "center" }}>
                No users found
              </td>
            </tr>
          )}
        </tbody>
      </table>

      <button className="ui button" onClick={() => navigate("/")}>
        Go Back
      </button>
    </div>
  );
};

export default ListUsers;
