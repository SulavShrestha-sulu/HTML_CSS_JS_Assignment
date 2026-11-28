const form = document.getElementById("studentForm");
const tbody = document.querySelector("#recordsTable tbody");
const status = document.getElementById("status");

form.addEventListener("submit", event => {
  event.preventDefault();

  const student = {
    name: document.getElementById("studentName").value.trim(),
    roll: document.getElementById("rollNumber").value.trim(),
    section: document.getElementById("section").value.trim(),
    age: document.getElementById("age").value.trim(),
    address: document.getElementById("address").value.trim(),
    phone: document.getElementById("phone").value.trim()
  };

  if (Object.values(student).some(value => value === "")) {
    status.textContent = "Please fill in all fields.";
    return;
  }

  if (!/^\d+$/.test(student.age) || Number(student.age) < 1) {
    status.textContent = "Please enter a valid age.";
    return;
  }

  if (!/^\d{7,15}$/.test(student.phone)) {
    status.textContent = "Please enter a valid phone number (7 to 15 digits).";
    return;
  }

  const row = document.createElement("tr");
  const values = [student.roll, student.name, student.section, student.age, student.address, student.phone];

  values.forEach(value => {
    const cell = document.createElement("td");
    cell.textContent = value;
    row.appendChild(cell);
  });

  const actionCell = document.createElement("td");
  const deleteButton = document.createElement("button");
  deleteButton.type = "button";
  deleteButton.textContent = "Delete";

  deleteButton.addEventListener("click", () => {
    row.remove();
    status.textContent = "Student record deleted.";
  });

  actionCell.appendChild(deleteButton);
  row.appendChild(actionCell);
  tbody.appendChild(row);

  status.textContent = "Student added successfully!";
  form.reset();
});

form.addEventListener("reset", () => {
  status.textContent = "Form cleared.";
});
