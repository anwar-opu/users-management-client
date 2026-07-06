import "./App.css";
import Users from "./components/Users";

const usersPromise = fetch("http://localhost:3000/users").then((res) =>
  res.json(),
);

function App() {
  return (
    <>
      <h3>User Management</h3>
      <Users usersPromise={usersPromise}></Users>
    </>
  );
}

export default App;
