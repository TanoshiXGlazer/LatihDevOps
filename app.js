const main = require("express");
const app = main()
const port = process.env.PORT || 3000;

app.use(main.json());

let students = [
  { id: 1, nama: "John Doe", class: "XI RPL I", major: "Software Engineering", age: 16 },
  { id: 2, nama: "Jane Smith", class: "XI RPL II", major: "Computer Science", age: 17 },
  { id: 3, nama: "Michael Johnson", class: "XI RPL III", major: "Information Technology", age: 18 },
];

let formatString = words => words.trim().toLowerCase().split(" ").map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(" ");

permittedClass = [
  "XI RPL I",
  "XI RPL II",
  "XI RPL III"
];

permittedMajor = [
  "Software Engineering",
  "Computer Science",
  "Information Technology",
  "Filsafat"
];

app.get("/", (req, res) => {
  res.json({ message: "Student Management API", success: true });
});

app.get("/students", (req, res) => {
  res.json({ data: students, success: true });
});

app.get("/students/:id", (req, res) => {
  const studentId = parseInt(req.params.id);
  const student = students.find((s) => s.id === studentId);
  if (!student) {
    return res.status(404).json({ message: "Student not found", success: false });
  }
  res.json({ data: student, success: true });
});

app.post("/students", (req, res) => {
  try {
    const data = req.body;
    const { nama, class: studentClass, major, age } = data;
    if (!nama || !studentClass || !major || !age) {
      return res.status(400).json({ message: `Missing required fields: nama, class, major, age`, success: false });
    }
    if (!permittedClass.includes(studentClass) || !permittedMajor.includes(formatString(major))) {
      return res.status(400).json({ message: "Invalid student class or major", success: false, permittedClass: permittedClass, permittedMajor: permittedMajor });
    }

    const newStudent = {
      id: students.length + 1,
      nama: formatString(nama),
      class: studentClass,
      major: formatString(major),
      age: age,
    };
    students.push(newStudent);
    res.status(201).json({ data: newStudent, success: true, message: "Student created successfully" });
  } catch (error) {
    res.status(500).json({ message: "Invalid request body", success: false });
  }
});

app.put("/students/:id", (req, res) => {
  const studentId = parseInt(req.params.id);
  const studentIndex = students.findIndex((s) => s.id === studentId);
  if (studentIndex === -1) {
    return res.status(404).json({ message: "Student not found", success: false });
  }

  const data = req.body;
  const { nama, class: studentClass, major, age } = data;
  if (!nama || !studentClass || !major || !age) {
    return res.status(400).json({ message: `Missing required fields: nama, class, major, age`, success: false });
  }
  if (!permittedClass.includes(studentClass) || !permittedMajor.includes(formatString(major))) {
    return res.status(400).json({ message: "Invalid student class or major", success: false, permittedClass: permittedClass, permittedMajor: permittedMajor });
  }
  data.nama = formatString(nama);
  data.major = formatString(major);
  students[studentIndex] = { ...students[studentIndex], ...data };
  res.json({ data: students[studentIndex], success: true });
});

app.delete("/students/:id", (req, res) => {
  const studentId = parseInt(req.params.id);
  const studentIndex = students.findIndex((s) => s.id === studentId);
  if (studentIndex === -1) {
    return res.status(404).json({ message: "Student not found", success: false });
  }
  const deletedStudent = students.splice(studentIndex, 1);
  res.json({ message: "Student deleted successfully", success: true });
});

app.listen(port, () => {
  console.log(`Server is running on port ${port} -> http://localhost:${port}`);
});