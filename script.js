let patients = JSON.parse(localStorage.getItem("patients")) || [];

function addPatient() {
    let name = document.getElementById("name").value;
    let age = document.getElementById("age").value;
    let disease = document.getElementById("disease").value;

    if (name === "" || age === "" || disease === "") {
        alert("Please fill all fields");
        return;
    }

    let patient = {
        name: name,
        age: age,
        disease: disease
    };

    patients.push(patient);
    localStorage.setItem("patients", JSON.stringify(patients));

    displayPatients();

    document.getElementById("name").value = "";
    document.getElementById("age").value = "";
    document.getElementById("disease").value = "";
}

function displayPatients() {
    let table = document.getElementById("patientList");
    table.innerHTML = "";

    patients.forEach((p, index) => {
        table.innerHTML += `
        <tr>
            <td>${p.name}</td>
            <td>${p.age}</td>
            <td>${p.disease}</td>
            <td><button onclick="deletePatient(${index})">Delete</button></td>
        </tr>
        `;
    });
}

function deletePatient(index) {
    patients.splice(index, 1);
    localStorage.setItem("patients", JSON.stringify(patients));
    displayPatients();
}

displayPatients();