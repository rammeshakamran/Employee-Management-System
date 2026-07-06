// Starting static list of 10 employees as required by assignment rules
let records = [
    { id: "ASE-101", name: "Rameesha", dept: "Development", desig: "Developer", status: "Active" },
    { id: "ASE-102", name: "Sara Khan", dept: "HR", desig: "Manager", status: "Active" },
    { id: "ASE-103", name: "Ahmad Malik", dept: "QA Testing", desig: "Tester", status: "Active" },
    { id: "ASE-104", name: "Eisha Khan", dept: "Development", desig: "Developer", status: "Active" },
    { id: "ASE-105", name: "Ali Raza", dept: "HR", desig: "Assistant", status: "Active" },
    { id: "ASE-106", name: "Hamza Abbas", dept: "Development", desig: "Lead", status: "Active" },
    { id: "ASE-107", name: "Hina Sheikh", dept: "QA Testing", desig: "Tester", status: "Active" },
    { id: "ASE-108", name: "Arham Shah", dept: "Design", desig: "UI Designer", status: "Active" },
]    

// Handles switching pages by modifying the hidden class
function changePage(pageId) {
    let pages = document.querySelectorAll('.page');
    for (let i = 0; i < pages.length; i++) {
        pages[i].classList.add('hidden');
    }
    
    document.getElementById(pageId).classList.remove('hidden');
    
    // Auto render if user opens directory view
    if (pageId === 'list') {
        showList();
    }
}

// Basic structural manual for loop to render dynamic cards
function showList() {
    let grid = document.getElementById('cardsGrid');
    let searchText = document.getElementById('searchBox').value.toLowerCase();
    let filterDept = document.getElementById('deptFilter').value;
    
    grid.innerHTML = ""; // reset output area
    
    for (let i = 0; i < records.length; i++) {
        let emp = records[i];
        
        let matchText = emp.name.toLowerCase().indexOf(searchText) > -1;
        let matchDept = (filterDept === 'all' || emp.dept === filterDept);
        
        if (matchText && matchDept) {
            grid.innerHTML += `
                <div class="box">
                    <h4>${emp.name}</h4>
                    <p><b>ID:</b> ${emp.id}</p>
                    <p><b>Dept:</b> ${emp.dept}</p>
                    <p><b>Desig:</b> ${emp.desig}</p>
                    <p><b>Status:</b> ${emp.status}</p>
                </div>`;
        }
    }
}

// Assignment validation engine using basic custom validation steps
function checkForm(e) {
    e.preventDefault();
    
    let id = document.getElementById('empid').value;
    let name = document.getElementById('name').value;
    let email = document.getElementById('email').value;
    let phone = document.getElementById('phone').value;
    let dept = document.getElementById('dept').value;
    let desig = document.getElementById('desig').value;
    let date = document.getElementById('jdate').value;
    let salary = document.getElementById('salary').value;
    let gender = document.querySelector('input[name="gender"]:checked');

    // Rule 1: Blank field block verification
    if (!id || !name || !email || !phone || !dept || !desig || !date || !salary || !gender) {
        alert("Error: All form fields must be filled!");
        return;
    }
    
    // Rule 2: Validation for Employee ID prefix
    if (id.indexOf("ASE-") !== 0) {
        alert("Error: Employee ID must start with 'ASE-'");
        return;
    }

    // Rule 3: Valid direct email layout containing '@' symbol
    if (email.indexOf("@") === -1) {
        alert("Error: Please provide a valid email format!");
        return;
    }
    
    // Rule 4: Checking phone length constraint exactly
    if (phone.length !== 11) {
        alert("Error: Phone number must be exactly 11 digits long");
        return;
    }
    
    // Rule 5: Negative salary assertion block
    if (Number(salary) < 0) {
        alert("Error: Salary cannot be a negative number!");
        return;
    }
    
    // Rule 6: Calendar date epoch validation setup
    let targetDate = new Date(date);
    let today = new Date();
    if (targetDate > today) {
        alert("Error: Joining date cannot be set in future timelines!");
        return;
    }

    // Process push execution if all criteria matched
    records.push({
        id: id,
        name: name,
        dept: dept,
        desig: desig,
        status: "Active"
    });

    alert("Success: Employee successfully registered inside database.");
    document.getElementById('myform').reset();
    changePage('list'); // Redirect to updated employee view
}

// Initial directory auto tracking list launch setup
window.onload = function() {
    showList();
};