const rows = document.querySelectorAll("#studentTable tr");
const attendanceDate = document.getElementById("attendanceDate");
const markDate = document.getElementById("markDate");
const message = document.getElementById("message");

// Attendance for each date, e.g. { "2026-12-21": { "Rahul": "Present" } }
const records = {};

// Today's date in local time (toISOString() would give the UTC date)
const now = new Date();
const today = [
    now.getFullYear(),
    String(now.getMonth() + 1).padStart(2, "0"),
    String(now.getDate()).padStart(2, "0")
].join("-");

attendanceDate.value = today;
markDate.value = today;
document.getElementById("totalStudents").textContent = rows.length;

// Show the table and summary cards for one date
function showDate(date) {
    const day = records[date] || {};
    let present = 0;
    let absent = 0;

    rows.forEach(row => {
        const name = row.cells[1].textContent;
        const status = day[name] || "Not Marked";
        const cell = row.cells[3];

        cell.textContent = status;
        cell.className = "status";

        if (status === "Present") {
            cell.classList.add("text-success", "fw-bold");
            present++;
        } else if (status === "Absent") {
            cell.classList.add("text-danger", "fw-bold");
            absent++;
        }
    });

    document.getElementById("presentCount").textContent = present;
    document.getElementById("absentCount").textContent = absent;
}

// Used by the Filter button
function filterAttendance() {
    if (!attendanceDate.value) {
        attendanceDate.value = today;
    }
    showDate(attendanceDate.value);
}

// Mark attendance
document.getElementById("attendanceForm").addEventListener("submit", function (event) {
    event.preventDefault();

    const name = document.getElementById("studentName").value;
    const date = markDate.value;
    const status = document.getElementById("statusSelect").value;

    if (!records[date]) {
        records[date] = {};
    }
    records[date][name] = status;

    attendanceDate.value = date;
    showDate(date);

    message.innerHTML = "";
    const alertBox = document.createElement("div");
    alertBox.className = "alert alert-success";
    alertBox.textContent = `${name} marked ${status} for ${date}.`;
    message.appendChild(alertBox);
    setTimeout(() => alertBox.remove(), 3000);

    this.reset();
    markDate.value = date;
});

showDate(today);
