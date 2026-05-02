import { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const [users, setUsers] = useState([]);
  const [message, setMessage] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [editId, setEditId] = useState(null);

  useEffect(() => {
      fetchUsers();
  }, []);

  const fetchUsers = async () => {
    const res = await axios.get("api.php");
    setUsers(res.data.readData);
    setMessage(a => a+" "+res.data.status);
  };

  const submit = async () => {
   var res;
    if (editId) {
      res = await axios.put("api.php", { id: editId, name, email });
      setEditId(null);
    } else {
      res = await axios.post("api.php", { name, email });
    }
    setMessage(res.data.status);
    setName("");
    setEmail("");
    fetchUsers();  
  };

  const editUser = (user) => {
    setEditId(user.id);
    setName(user.name);
    setEmail(user.email);
  };

  const deleteUser = async (id) => {
    if (!confirm("Delete this user?")) return;
    const res = await axios.delete("api.php", {data:{id}});
    setMessage(res.data.status);
    fetchUsers();
  };

  return (
    <div>
      <p>{message}</p>
      <h3>React + PHP CRUD</h3>
      <div>
        <input value={name} onChange={(e) => setName(e.target.value)} placeholder="user name"/>
        <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="user email" />
        <button onClick={submit}> {editId ? "Update" : "Add"}</button>
      </div>
      <table>
        <thead>
            <tr>
                <th>Id</th>
                <th>Name</th>
                <th>Email</th>
                <th width="150">Actions</th>
            </tr>
        </thead>
        {users.map((user) => (
          <>
            <tr>
              <td>{user.id}</td>
              <td>{user.name}</td>
              <td>{user.email}</td>
              <td>
                <button onClick={() => editUser(user)}>Edit</button>
                <button onClick={() => deleteUser(user.id)}>Delete</button>
              </td>
            </tr>
          </>
        ))}
      </table>
    </div>
  );
}

export default App;