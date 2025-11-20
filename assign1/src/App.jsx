import React from "react";
import UserList from "./components/UserList";
import Navbar from "./components/Navbar";
import "./App.css";

function App() {
  return (
    <div className="App">
      <Navbar />
      <h1>React User Grid</h1>
      <UserList />
    </div>
  );
}

export default App;
