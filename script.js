// 🟢 Elements
const form = document.getElementById("studentForm");
const nameInput = document.getElementById("name");
const ageInput = document.getElementById("age");
const courseInput = document.getElementById("course");
const cityInput = document.getElementById("city");
const tableBody = document.querySelector("#studentTable tbody");
const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");
const resetBtn = document.getElementById("resetBtn");
const noDataMsg = document.getElementById("noDataMsg");

// 🟢 Data
let students = [];
let editIndex = null;

// 🟢 LocalStorage load
function loadFromLocalStorage() {
  const data = localStorage.getItem("students");
  if (data) students = JSON.parse(data);
  displayStudents(students);
}
loadFromLocalStorage();

// 🟢 Save to LocalStorage
function saveToLocalStorage() {
  localStorage.setItem("students", JSON.stringify(students));
}

// 🟢 Create / Update
form.addEventListener("submit", (e) => {
  e.preventDefault();

  const student = {
    name: nameInput.value.trim(),
    age: ageInput.value.trim(),
    course: courseInput.value.trim(),
    city: cityInput.value.trim()
  };

  if (editIndex === null) {
    students.push(student);
  } else {
    students[editIndex] = student;
    editIndex = null;
  }

  form.reset();
  saveToLocalStorage();
  displayStudents(students);
});

// 🟢 Display Students
function displayStudents(list) {
  tableBody.innerHTML = "";

  if (list.length === 0) {
    noDataMsg.style.display = "block";
    return;
  } else {
    noDataMsg.style.display = "none";
  }

  list.forEach((stu, index) => {
    const row = `
      <tr>
        <td>${index + 1}</td>
        <td>${stu.name}</td>
        <td>${stu.age}</td>
        <td>${stu.course}</td>
        <td>${stu.city}</td>
        <td>
          <button onclick="editStudent(${index})">Edit</button>
          <button onclick="deleteStudent(${index})">Delete</button>
        </td>
      </tr>`;
    tableBody.innerHTML += row;
  });
}

// 🟢 Edit
function editStudent(index) {
  const stu = students[index];
  nameInput.value = stu.name;
  ageInput.value = stu.age;
  courseInput.value = stu.course;
  cityInput.value = stu.city;
  editIndex = index;
}

// 🟢 Delete
function deleteStudent(index) {
  students.splice(index, 1);
  saveToLocalStorage();
  displayStudents(students);
}

// 🟢 Search
searchBtn.addEventListener("click", () => {
  const query = searchInput.value.toLowerCase().trim();
  const filtered = students.filter(stu =>
    stu.name.toLowerCase().includes(query) ||
    stu.age.toString().includes(query) ||
    stu.course.toLowerCase().includes(query) ||
    stu.city.toLowerCase().includes(query)
  );
  displayStudents(filtered);
});

// 🟢 Reset (only search clear)
resetBtn.addEventListener("click", () => {
  searchInput.value = "";
  displayStudents(students);
});
