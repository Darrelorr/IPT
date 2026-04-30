import { useState, useEffect } from "react";
import axios from "axios";
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Sidebar from "./Sidebar";
import './users.css';


function Users() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [users, setUsers] = useState([]);
  const [editIndex, setEditIndex] = useState(null);

  //FETCH USERS
  function fetchUsers() {
    axios
      .get("http://localhost:1337/users-mongo")
      .then((response) => {
        setUsers(response.data);
      })
      .catch((error) => {
        console.error("Error fetching users:", error);
      });
  }

  useEffect(() => {
    fetchUsers();
  }, []);

  //EDIT USER
  function handleEdit(index) {
    setEditIndex(index);
    setName(users[index].name);
    setEmail(users[index].email);
    setPassword("");
  }

  //HANDLE UPDATE
  async function handleUpdate() {
    if (editIndex === null) return;
    try {
      const userId = users[editIndex]._id;
      await axios.put(`http://localhost:1337/edit-user-mongo/${userId}`, {
        name,
        email,
        ...(password && { password }),
      });
      fetchUsers();
      setName("");
      setEmail("");
      setPassword("");
      setEditIndex(null);
    } catch (err) {
      console.error(err);
    }
  }

  //ADD USER
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:1337/add-user-db", {
        name: name,
        email: email,
        password: password,
      });
      console.log("User added:", res.data);
      fetchUsers();
      setName("");
      setEmail("");
      setPassword("");
    } catch (err) {
      console.error(err);
    }
  };

  //HANDLE DELETE
  const handleDelete = async (index) => {
    if (window.confirm("Are you sure you want to delete this user?")) {
      try {
        const userId = users[index]._id;
        await axios.delete(`http://localhost:1337/delete-user-mongo/${userId}`);
        fetchUsers();
      } catch (err) {
        console.error(err);
      }
    }
  };

  return (
    <div className="dashboard">
      <div className="sidebar">
        <Sidebar />
      </div>

      <div className="usersPage">
        <h1>Users</h1>

        <form onSubmit={handleSubmit}>
          <TextField
            label="Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            fullWidth
            margin="normal"
            required
          />
          <TextField
            label="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            fullWidth
            margin="normal"
            required
          />
          <TextField
            label="Password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            fullWidth
            margin="normal"
            required={editIndex === null}
            placeholder={editIndex !== null ? "Leave blank to keep current password" : ""}
          />

          {editIndex !== null ? (
            <>
              <Button type="button" variant="contained" color="secondary" onClick={handleUpdate} style={{ marginRight: 8 }}>
                Update User
              </Button>
              <Button type="button" variant="outlined" onClick={() => {
                setEditIndex(null);
                setName("");
                setEmail("");
                setPassword("");
              }}>
                Cancel
              </Button>
            </>
          ) : (
            <Button type="submit" variant="contained" color="primary">
              Add User
            </Button>
          )}
        </form>

        <Table className="usersTable">
          <TableHead>
            <TableRow>
              <TableCell><b>Name</b></TableCell>
              <TableCell><b>Email</b></TableCell>
              <TableCell><b>Actions</b></TableCell>
              <TableCell></TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {users.map((user, index) => (
              <TableRow key={user._id}>
                <TableCell>{user.name}</TableCell>
                <TableCell>{user.email}</TableCell>
                <TableCell>
                  <Button variant="outlined" color="primary" onClick={() => handleEdit(index)}>Edit</Button>
                </TableCell>
                <TableCell>
                  <Button variant="outlined" color="secondary" onClick={() => handleDelete(index)}>Delete</Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>

      </div>
    </div>
  );
}

export default Users;