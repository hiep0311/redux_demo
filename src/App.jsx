import React, { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { increment, decrement, reset } from "./store";
import "./App.css"; 
import getUsers from "./api/fetchApi";

export default function App() {
  // Lấy dữ liệu từ store
  const count = useSelector((state) => state.counter.value);

  // Tạo dispatch để gửi action
  const dispatch = useDispatch();

  const [users, setUsers] = useState([]);

  useEffect(() => {
    getUsers().then((data) => {
      setUsers(data);
    })
  }, []);

  return (
    <div className="app-counter">
      <div className="counter-box">
        <h1>Tao ước mình bớt đẳng cấp 1 chút</h1>
        <h1>Để sống hòa đồng thì tốt biết bao</h1>
        <h2>Gia tri: {count}</h2>

        <button onClick={() => dispatch(increment())}>Tang</button>
        <button onClick={() => dispatch(decrement())}>Giam</button>
        <button onClick={() => dispatch(reset())}>Reset</button>

        <ul>
          {users.map((u) =>(
            <li key={u.id}>{u.name} | {u.email}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}
