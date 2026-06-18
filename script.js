function addPatient() {

    let name = document.getElementById("name").value;
    let age = document.getElementById("age").value;
    let gender = document.getElementById("gender").value;
    let disease = document.getElementById("disease").value;

    let table = document.getElementById("patientTable");

    let row = table.insertRow();

    row.insertCell(0).innerHTML = name;
    row.insertCell(1).innerHTML = age;
    row.insertCell(2).innerHTML = gender;
    row.insertCell(3).innerHTML = disease;
}

function bookAppointment() {

    let patient = document.getElementById("patientName").value;
    let doctor = document.getElementById("doctorName").value;
    let date = document.getElementById("date").value;
    let time = document.getElementById("time").value;

    let table = document.getElementById("appointmentTable");

    let row = table.insertRow();

    row.insertCell(0).innerHTML = patient;
    row.insertCell(1).innerHTML = doctor;
    row.insertCell(2).innerHTML = date;
    row.insertCell(3).innerHTML = time;
}