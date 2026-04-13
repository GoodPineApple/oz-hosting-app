import { useEffect, useState } from "react";
import { db } from "./firebase";
import { collection, addDoc, onSnapshot, query } from "firebase/firestore";

export default function App() {
  const [users, setUsers] = useState([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  // 1. 실시간 리스너 설정 (컴포넌트 마운트 시 한 번만 실행)
  useEffect(() => {
    const q = query(collection(db, "users"));

    // onSnapshot은 DB가 변경될 때마다 자동으로 실행됩니다.
    const unsubscribe = onSnapshot(q, (querySnapshot) => {
      const userArray = querySnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setUsers(userArray);
    });

    // 컴포넌트 언마운트 시 리스너 해제
    return () => unsubscribe();
  }, []); // 의존성 배열을 비워둠으로써 딱 한 번만 실행

  const addUser = async () => {
    if (name === "" || email === "") return;

    try {
      await addDoc(collection(db, "users"), {
        name: name,
        email: email,
        createdAt: new Date(), // 정렬을 위해 추가하면 좋습니다.
      });

      // setUsers를 직접 할 필요가 없습니다. onSnapshot이 감지해서 업데이트합니다.
      setName("");
      setEmail("");
    } catch (e) {
      console.error("Error adding document: ", e);
    }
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
        {users.map((user, idx) => (
          <div key={idx}>
            <h2>
              {idx + 1}. {user.name}
            </h2>
            <p>{user.email}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
