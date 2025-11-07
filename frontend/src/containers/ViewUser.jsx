import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../api/axiosInstance";

const ViewUser = () => {
  const { id } = useParams();
  const [user, setUser] = useState("");
  const navigate = useNavigate();

  const fetchUser = async () => {
    try {
      const response = await api.get(`/getloggeduser/${id}`);
      console.log("response",response)
      setUser(response.data);
    } catch (err) {
      console.error("Error fetching user:", err);
    }
  };

  useEffect(() => {
    fetchUser();
  }, [id]);
  console.log("user",user)
  return (
    <div className="ui container">
      <h2 className="ui header">View User</h2>
      <div className="ui segment">
        <p><strong>Name:</strong> {user?.user?.name}</p>
        <p><strong>Email:</strong> {user?.user?.email}</p>
      </div>
      <button className="ui button" onClick={() => navigate("/users")}>
        Back
      </button>
    </div>
  );
};

export default ViewUser;
