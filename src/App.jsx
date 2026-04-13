import { useEffect, useState } from "react";
import { db } from "./firebase";
import { collection, addDoc, getDocs } from "firebase/firestore";

export default function App() {
  const [users, setUsers] = useState([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  useEffect(() => {
    const fetchUsers = async () => {
      const querySnapshot = await getDocs(collection(db, "users"));
      const userSnapshot = querySnapshot.docs.map((doc) => doc.data());
      console.log(userSnapshot);
      setUsers(userSnapshot);
    };
    fetchUsers();
  }, []);

  const addUser = async () => {
    await addDoc(collection(db, "users"), {
      name: name,
      email: email,
    });
    setName("");
    setEmail("");
  };

  return (
    <div>
      <h1>Firebase Hosting + Firestore 예시</h1>
      <div>
        <input
          type="text"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <button onClick={addUser}>Add User</button>
      </div>
      <div>
        {users.map((user) => (
          <div key={user.id}>
            <h2>{user.name}</h2>
            <p>{user.email}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
