import React, { useState } from "react";
import UserTable from "/src/tables/UserTable";
import EditUserForm from "/src/forms/EditUserForm";
import AddUserForm from "/src/forms/AddUserForm";

const App = () => {
  const usersData = [
    { id: 1, name: "Tania", username: "floppydiskette" },
    { id: 2, name: "Craig", username: "siliconeidolon" },
    { id: 3, name: "Ben", username: "benisphere" }
  ];
  const [users, setUsers] = useState(usersData);
  const [currentUser, setCurrentUser] = useState("");
  const [editing, setEditing] = useState(false);

  const addUser = user => {
    user.id = users.length + 1;
    setUsers([...users, user]);
  };
  const deleteUser = id => {
    setEditing(false);
    setUsers(users.filter(user => user.id !== id));
  };
  const editRow = user => {
    setEditing(true);
    setCurrentUser(user);
  };
  const updateUser = (id, updatedUser) => {
    setEditing(false);
    setUsers(users.map(user => (user.id === id ? updatedUser : user)));
  };

  return (
    <div>
      <h1>CRUD App with Hooks</h1>
      <div>
        <div>
          <div>
              <h2>{editing ? "Edit user" : "Add user"}</h2>
              {!editing ? (
                <AddUserForm
                  addUser={addUser}
                />
              ):(
                <EditUserForm
                  setEditing={setEditing}
                  currentUser={currentUser}
                  setCurrentUser={setCurrentUser}
                  updateUser={updateUser}
                />
              )}
          </div>
        </div>
        <div>
          <h2>View users</h2>
          <UserTable users={users} editRow={editRow} deleteUser={deleteUser} />
        </div>
      </div>
    </div>
  );
};
export default App;
