// Handle Student Login
document.addEventListener("DOMContentLoaded", () => {
  const studentLoginForm = document.getElementById("studentLoginForm");
  if (studentLoginForm) {
    studentLoginForm.addEventListener("submit", (e) => {
      e.preventDefault();
      // Redirect to student info page
      window.location.href = "student-info.html";
    });
  }

  // Handle Student Registration
  const studentForm = document.getElementById("studentForm");
  if (studentForm) {
    studentForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const student = {
        name: document.getElementById("name").value,
        age: document.getElementById("age").value,
        gender: document.getElementById("gender").value,
        course: document.getElementById("course").value,
        phone: document.getElementById("phone").value,
      };

      let students = JSON.parse(localStorage.getItem("students")) || [];
      students.push(student);
      localStorage.setItem("students", JSON.stringify(students));

      alert("Thank you! Registration successful.");
      window.location.href = "index.html";
    });
  }

  // Handle Admin Login
  const adminLoginForm = document.getElementById("adminLoginForm");
  if (adminLoginForm) {
    adminLoginForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const user = document.getElementById("adminUser").value;
      const pass = document.getElementById("adminPass").value;

      if (user === "hari" && pass === "hari") {
        document.getElementById("adminLoginSection").style.display = "none";
        document.getElementById("adminDashboard").style.display = "block";
        loadStudents();
      } else {
        alert("Invalid Admin Credentials!");
      }
    });
  }
});

// Load Students into Admin Table
function loadStudents() {
  const students = JSON.parse(localStorage.getItem("students")) || [];
  const tbody = document.querySelector("#studentTable tbody");
  tbody.innerHTML = "";

  students.forEach((student, index) => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${student.name}</td>
      <td>${student.age}</td>
      <td>${student.gender}</td>
      <td>${student.course}</td>
      <td>${student.phone}</td>
      <td><button onclick="deleteStudent(${index})">Delete</button></td>
    `;
    tbody.appendChild(row);
  });
}

// Delete Student Record
function deleteStudent(index) {
  let students = JSON.parse(localStorage.getItem("students")) || [];
  students.splice(index, 1);
  localStorage.setItem("students", JSON.stringify(students));
  loadStudents();
}
