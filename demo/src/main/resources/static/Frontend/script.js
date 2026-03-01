const API_URL = "http://localhost:8080/employees";

// Fetch all employees
function fetchEmployees() {
    fetch(API_URL)
        .then(response => response.json())
        .then(data => {
            const table = document.getElementById("employeeTable");
            table.innerHTML = "";

            data.forEach(emp => {
                table.innerHTML += `
                    <tr>
                        <td>${emp.id}</td>
                        <td>${emp.name}</td>
                        <td>${emp.role}</td>
                        <td>
                            <button class="deleteEmployee-btn" onclick ="deleteEmployee(${emp.id})">
                                Delete
                            </button>
                            <button class="editEmployee-btn" onclick="editEmployee(${emp.id})">
                                Edit
                            </button>
                        </td>
                    </tr>
                `;
            });
        });
}

// Add employee
function addEmployee() {
    const name = document.getElementById("name").value;
    const role = document.getElementById("role").value;

    if (!name || !role) {
        alert("Please enter name and role");
        return;
    }

    fetch(API_URL, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ name, role })
    })
    .then(() => {
        document.getElementById("name").value = "";
        document.getElementById("role").value = "";
        fetchEmployees();
    });
}

// Delete employee
function deleteEmployee(id) {
    fetch(`${API_URL}/${id}`, {
        method: "DELETE"
    })
    .then(() => fetchEmployees());
}
// Edit employee
function editEmployee(id) {
    fetch(`${API_URL}/${id}`)
        .then(response => response.json())
        .then(emp => {
            document.getElementById("employeeId").value = emp.id;
            document.getElementById("name").value = emp.name;
            document.getElementById("role").value = emp.role;
        });
}

// Load when page opens
fetchEmployees();