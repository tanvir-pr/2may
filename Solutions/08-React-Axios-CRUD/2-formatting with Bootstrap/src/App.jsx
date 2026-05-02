import { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const [users, setUsers] = useState([]);
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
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
    const res = await axios.delete("api.php", {data:{id}});
    setMessage(res.data.status);
    fetchUsers();
  };

  return (
    <div className="container mt-5">
      <p>{message}</p>
      <h3 className="mb-3">React + PHP CRUD</h3>
      <div className="input-group mb-3">
        <input className="form-control" value={name} onChange={(e) => setName(e.target.value)} placeholder="user name" />
        <input className="form-control" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="user email" />
        <button className="btn btn-primary" onClick={submit}> {editId ? "Update" : "Add"}</button>
      </div>
      <table class="table table-bordered">
        <thead class="table-dark">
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
                <button className="btn btn-warning btn-sm" onClick={() => editUser(user)}>Edit</button>
                <button className="btn btn-danger btn-sm" onClick={() => deleteUser(user.id)}>Delete</button>
              </td>
            </tr>
          </>
        ))}
      </table>
    </div>
  );
}

export default App;