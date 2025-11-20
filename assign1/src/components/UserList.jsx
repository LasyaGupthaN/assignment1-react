import React, { useState, useEffect } from "react";
import usersData from "../data/user.js";
import UserCard from "./UserCard";

function UserList() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    // Simulate data loading
    setTimeout(() => {
      setUsers(usersData);
    }, 500);
  }, []);

  return (
    <div>
      <h2>All Users</h2>
      <div className="grid-container">
        {users.map((user) => (
          <UserCard key={user.id} user={user} />
        ))}
      </div>
    </div>
  );
}

export default UserList;
