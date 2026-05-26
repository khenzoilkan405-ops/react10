import { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "../components/navbar";

function Home() {
  const [users, setUsers] = useState([]);

  async function getUsers() {
    try {
      const response = await axios.get(
        "https://jsonplaceholder.typicode.com/users"
      );

      setUsers(response.data);
    } catch (error) {
      console.log(error);
    }
  }

  useEffect(() => {
    getUsers();
  }, []);

  return (
    <div>
      <h1>Daftar Users</h1>

      {users.map((user) => (
        <div key={user.id}>
          <h3>ID: {user.id}</h3>
          <h2>{user.name}</h2>
          <p>{user.email}</p>
        </div>
      ))}
    </div>
  );
}

export default Home;