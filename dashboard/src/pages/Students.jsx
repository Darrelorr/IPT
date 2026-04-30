import { useState, useEffect } from "react";
import axios from "axios";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import Sidebar from "./Sidebar";
import "./Students.css";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import MenuItem from "@mui/material/MenuItem";
import { Avatar } from "@mui/material"; 

function Students() {
  const [idNumber, setIdNumber] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [middleName, setMiddleName] = useState("");
  const [course, setCourse] = useState("");
  const [yearLevel, setYearLevel] = useState("");
  const [students, setStudents] = useState([]);
  const [selectedImage, setSelectedImage] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [message, setMessage] = useState("");
  const [editId, setEditId] = useState(null);

  // FETCH STUDENTS
  const fetchStudents = () => {
    axios
      .get("http://localhost:1337/students")
      .then((response) => {
        setStudents(response.data);
      })
      .catch((error) => {
        console.error("Error fetching students:", error);
      });
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  // EDIT STUDENT
  function handleEdit(student) {
    setEditId(student._id);
    setIdNumber(student.idNumber);
    setFirstName(student.firstName);
    setLastName(student.lastName);
    setMiddleName(student.middleName);
    setCourse(student.course);
    setYearLevel(student.yearLevel);
    setImagePreview(student.photo ? `http://localhost:1337${student.photo}` : null);
    setSelectedImage(null);
  }

  // HANDLE UPDATE
  async function handleUpdate() {
    if (!editId) return;

    const formData = new FormData();
    formData.append("idNumber", idNumber);
    formData.append("firstName", firstName);
    formData.append("lastName", lastName);
    formData.append("middleName", middleName);
    formData.append("course", course);
    formData.append("yearLevel", yearLevel);
    if (selectedImage) {
      formData.append("photo", selectedImage);
    }

    try {
      await axios.put(`http://localhost:1337/edit-student/${editId}`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      fetchStudents();
      setIdNumber("");
      setFirstName("");
      setLastName("");
      setMiddleName("");
      setCourse("");
      setYearLevel("");
      setSelectedImage(null);
      setImagePreview(null);
      setEditId(null);
      alert("Student updated successfully!");
    } catch (err) {
      console.error(err);
      alert("Error updating student.");
    }
  }

  // HANDLE SUBMIT
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!idNumber || !firstName || !lastName) {
      setMessage("ID, First Name, and Last Name are required!");
      return;
    }

    if (!course) {
      setMessage("Course is required!");
      return;
    }

    if (!yearLevel || !["1", "2", "3", "4", "5"].includes(yearLevel.toString())) {
      setMessage("Year Level must be 1, 2, 3, 4, or 5.");
      return;
    }

    const formData = new FormData();
    formData.append("idNumber", idNumber);
    formData.append("firstName", firstName);
    formData.append("lastName", lastName);
    formData.append("middleName", middleName);
    formData.append("course", course);
    formData.append("yearLevel", yearLevel);
    if (selectedImage) {
      formData.append("photo", selectedImage);
    }

    try {
      await axios.post("http://localhost:1337/add-student", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      alert("Student added successfully!");
      setIdNumber("");
      setFirstName("");
      setLastName("");
      setMiddleName("");
      setCourse("");
      setYearLevel("");
      setSelectedImage(null);
      setImagePreview(null);
      setMessage("");
      fetchStudents();
    } catch (err) {
      console.error(err);
      setMessage("Error adding student.");
    }
  };

  // HANDLE DELETE
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this student?")) return;
    try {
      await axios.delete(`http://localhost:1337/delete-student/${id}`);
      fetchStudents();
      alert("Student deleted successfully!");
    } catch (err) {
      console.error(err);
      alert("Error deleting student.");
    }
  };

  return (
    <div className="dashboard">
      <Sidebar />
      <div className="lamanNgPage">
        {message && <p style={{ color: "red" }}>{message}</p>}
        <form onSubmit={handleSubmit} style={{ maxWidth: "600px" }}>
          <TextField
            label="ID Number"
            type="number"
            value={idNumber}
            onChange={(e) => setIdNumber(e.target.value)}
            fullWidth
            margin="normal"
          />
          <TextField
            label="First Name"
            value={firstName}
            onChange={(e) => {
              if (/^[a-zA-Z\s]*$/.test(e.target.value)) setFirstName(e.target.value);
            }}
            fullWidth
            margin="normal"
          />
          <TextField
            label="Last Name"
            value={lastName}
            onChange={(e) => {
              if (/^[a-zA-Z\s]*$/.test(e.target.value)) setLastName(e.target.value);
            }}
            fullWidth
            margin="normal"
          />
          <TextField
            label="Middle Name"
            value={middleName}
            onChange={(e) => {
              if (/^[a-zA-Z\s]*$/.test(e.target.value)) setMiddleName(e.target.value);
            }}
            fullWidth
            margin="normal"
          />
          <TextField
            select
            label="Course"
            value={course}
            onChange={(e) => setCourse(e.target.value)}
            fullWidth
            margin="normal"
          >
            <MenuItem value="BSIT">BSIT</MenuItem>
            <MenuItem value="BSCS">BSCS</MenuItem>
            <MenuItem value="BSLIS">BSLIS</MenuItem>
            <MenuItem value="BSMATH">BSMATH</MenuItem>
            <MenuItem value="BSCE">BSCE</MenuItem>
            <MenuItem value="BSAR">BSAR</MenuItem>
            <MenuItem value="BSEE">BSEE</MenuItem>
            <MenuItem value="BSCPE">BSCPE</MenuItem>
            <MenuItem value="BSECE">BSECE</MenuItem>
          </TextField>
          <TextField
            select
            label="Year Level"
            value={yearLevel}
            onChange={(e) => setYearLevel(e.target.value)}
            fullWidth
            margin="normal"
          >
            <MenuItem value="1">1</MenuItem>
            <MenuItem value="2">2</MenuItem>
            <MenuItem value="3">3</MenuItem>
            <MenuItem value="4">4</MenuItem>
            <MenuItem value="5">5</MenuItem>
          </TextField>
          <input
            type="file"
            onChange={(e) => {
              setSelectedImage(e.target.files[0]);
              setImagePreview(URL.createObjectURL(e.target.files[0]));
            }}
          />
          {imagePreview && (
            <Avatar src={imagePreview} style={{ width: 100, height: 100, marginTop: 10 }} />
          )}
          {editId ? (
            <Button variant="contained" color="secondary" type="button" onClick={handleUpdate}>
              Update Student
            </Button>
          ) : (
            <Button type="submit" variant="contained" color="primary">
              Add Student
            </Button>
          )}
        </form>

        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Photo</TableCell>
              <TableCell>ID</TableCell>
              <TableCell>Last Name</TableCell>
              <TableCell>First Name</TableCell>
              <TableCell>Middle Name</TableCell>
              <TableCell>Course</TableCell>
              <TableCell>Year</TableCell>
              <TableCell>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {students.map((s) => (
              <TableRow key={s._id || s.idNumber}>
                <TableCell>
                  {s.photo && <Avatar src={`http://localhost:1337${s.photo}`} />}
                </TableCell>
                <TableCell>{s.idNumber}</TableCell>
                <TableCell>{s.lastName}</TableCell>
                <TableCell>{s.firstName}</TableCell>
                <TableCell>{s.middleName}</TableCell>
                <TableCell>{s.course}</TableCell>
                <TableCell>{s.yearLevel}</TableCell>
                <TableCell>
                  <Button color="primary" onClick={() => handleEdit(s)}>
                    Edit
                  </Button>
                  <Button color="error" onClick={() => handleDelete(s._id)}>
                    Delete
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}

export default Students;