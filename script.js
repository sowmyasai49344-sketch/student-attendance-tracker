
let savedStudents = localStorage.getItem("students");

let students = savedStudents
    ? JSON.parse(savedStudents)
    : [
        { name: "Sowmya", status: "Not Marked" },
        { name: "Hasini", status: "Not Marked" },
        { name: "Thrija", status: "Not Marked" }
    ];

function saveStudents() {
    localStorage.setItem("students", JSON.stringify(students));
}

// Add student
function addStudent() {
    let input = document.getElementById("studentName");
    let name = input.value.trim();

    if (name === "") {
        alert("Please enter a student name");
        return;
    }

    let exists = students.some(
        student => student.name.toLowerCase() === name.toLowerCase()
    );

    if (exists) {
        alert("Student already exists");
        return;
    }

    students.push({ name: name, status: "Not Marked" });

    input.value = "";
    saveStudents();
    displayStudents();
    updateAttendance();
}

// Display students
function displayStudents() {
    let studentList = document.getElementById("studentList");
    studentList.innerHTML = "";

    students.forEach(function(student, index) {
        let studentDiv = document.createElement("div");
        studentDiv.className = "student";

        studentDiv.innerHTML = `
            <span>${student.name}</span>

            <div class="buttons">
                <button class="present"
                    onclick="markAttendance(${index}, 'Present')">
                    Present
                </button>

                <button class="absent"
                    onclick="markAttendance(${index}, 'Absent')">
                    Absent
                </button>

                <button class="delete"
                    onclick="deleteStudent(${index})">
                    Delete
                </button>
            </div>
        `;

        studentList.appendChild(studentDiv);
    });
}

// Mark attendance
function markAttendance(index, status) {
    students[index].status = status;

    document.getElementById("result").innerHTML =
        students[index].name + " marked as " + status;

    saveStudents();
    updateAttendance();
}

// Delete student
function deleteStudent(index) {
    let studentName = students[index].name;

    let confirmDelete = confirm(
        "Do you want to delete " + studentName + "?"
    );

    if (confirmDelete) {
        students.splice(index, 1);

        document.getElementById("result").innerHTML =
            studentName + " deleted successfully";

        saveStudents();
        displayStudents();
        updateAttendance();
    }
}

// Update summary
function updateAttendance() {
    let presentCount = 0;
    let absentCount = 0;

    for (let student of students) {
        if (student.status === "Present") {
            presentCount++;
        } else if (student.status === "Absent") {
            absentCount++;
        }
    }

    let total = students.length;
    let notMarked = total - presentCount - absentCount;

    let percentage = total === 0
        ? 0
        : (presentCount / total) * 100;

    document.getElementById("total").innerHTML =
        "Total Students: " + total;

    document.getElementById("presentCount").innerHTML =
        "Present: " + presentCount;

    document.getElementById("absentCount").innerHTML =
        "Absent: " + absentCount;

    document.getElementById("notMarked").innerHTML =
        "Not Marked: " + notMarked;

    document.getElementById("percentage").innerHTML =
        "Attendance Percentage: " + percentage.toFixed(1) + "%";
}

// Reset attendance
function resetAttendance() {
    students.forEach(function(student) {
        student.status = "Not Marked";
    });

    document.getElementById("result").innerHTML =
        "Attendance: Not Marked";

    saveStudents();
    displayStudents();
    updateAttendance();
}

// Initial display
displayStudents();
updateAttendance();
