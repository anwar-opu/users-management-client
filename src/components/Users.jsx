import { use, useState } from "react";

const Users = ({ usersPromise }) => {
  const initialUsers = use(usersPromise);
  const [users, setUsers] = useState(initialUsers);

  //   console.log(users);
  // handler for form
  const handleAddUser = (event) => {
    event.preventDefault();
    const form = event.target;
    const name = form.name.value;
    const email = form.email.value;
    console.log(name, email);

    const newUser = { name, email };

    // send data to the server
    fetch("http://localhost:3000/users", {
      method: "POST",
      headers: {
        "Content-type": "application/json",
      },
      body: JSON.stringify(newUser),
    })
      .then((res) => res.json())
      .then((data) => {
        const newUsers = [...users, data];
        setUsers(newUsers);
        event.target.reset();
      });
  };
  return (
    <div>
      <div>
        <h3>Add a User</h3>
        <form onSubmit={handleAddUser}>
          <input type="text" name="name" placeholder="Name" id="" />
          <br />
          <input type="email" name="email" placeholder="Email" id="" />
          <br />
          <button type="submit">Add user</button>
        </form>
      </div>
      <div>
        {users.map((user) => (
          <p key={user.id}>
            {user.name} Email: {user.email}
          </p>
        ))}
      </div>
    </div>
  );
};

export default Users;
