const output = document.getElementById("output");

function show(value) {
  output.textContent += value + "\n";
  console.log(value);
}

function getStudentName() {
  let name = prompt("Enter student name:");
  while (name === null || name.trim() === "") {
    name = prompt("Please enter a valid student name:");
  }
  return name.trim();
}

function getMarks() {
  const marks = [];

  for (let i = 1; i <= 3; i++) {
    let value = prompt("Enter marks for subject " + i + " (0-100):");

    while (value === null || value.trim() === "" || isNaN(value) || Number(value) < 0 || Number(value) > 100) {
      value = prompt("Please enter a number from 0 to 100 for subject " + i + ":");
    }

    marks.push(Number(value));
  }

  return marks;
}

function calculateTotal(a, b, c) {
  return a + b + c;
}

function calculatePercentage(total) {
  return (total / 300) * 100;
}

function calculateGrade(percentage) {
  if (percentage >= 90) return "A+";
  if (percentage >= 80) return "A";
  if (percentage >= 70) return "B";
  if (percentage >= 60) return "C";
  if (percentage >= 50) return "D";
  return "F";
}

function checkResult(marks) {
  return marks.every(mark => mark >= 40) ? "PASS" : "FAIL";
}

function displayResult(name, marks, total, percentage, grade, result) {
  show("Student Name: " + name);
  marks.forEach((mark, index) => show("Subject " + (index + 1) + ": " + mark));
  show("Total Marks: " + total);
  show("Percentage: " + percentage.toFixed(2) + "%");
  show("Grade: " + grade);
  show("Result: " + result);
}

const name = getStudentName();
const marks = getMarks();
const total = calculateTotal(marks[0], marks[1], marks[2]);
const percentage = calculatePercentage(total);

displayResult(name, marks, total, percentage, calculateGrade(percentage), checkResult(marks));
