let students = JSON.parse(localStorage.getItem('students')) || [];
let users = JSON.parse(localStorage.getItem('users')) || [];
let editIndex = -1;


function showNotice(msg, isError = false) {
    const pop = document.getElementById('popup-note');
    pop.textContent = msg;
    pop.className = `popup show ${isError ? 'error' : 'success'}`;
    setTimeout(() => pop.className = 'popup', 3000);
}

function toggleAuth() {
    document.getElementById('login-box').classList.toggle('hidden');
    document.getElementById('register-box').classList.toggle('hidden');
}


function handleRegister() {
    const u = document.getElementById('user-reg').value;
    const p = document.getElementById('pass-reg').value;
    if(!u || !p) return showNotice("Fill all fields", true);
    users.push({u, p});
    localStorage.setItem('users', JSON.stringify(users));
    showNotice("Account Created!");
    toggleAuth();
}

function handleLogin() {
    const u = document.getElementById('user-login').value;
    const p = document.getElementById('pass-login').value;
    const match = users.find(user => user.u === u && user.p === p);
    
    if(match || (u === 'admin' && p === '1234')) {
        showNotice("Successfully logged in!");
        document.getElementById('auth-container').classList.add('hidden');
        document.getElementById('main-dashboard').classList.remove('hidden');
        renderTable();
    } else {
        showNotice("Error: Invalid credentials", true);
    }
}


function showLogoutConfirm() { document.getElementById('logout-modal').classList.remove('hidden'); }
function hideLogoutConfirm() { document.getElementById('logout-modal').classList.add('hidden'); }
function confirmLogout() {
    hideLogoutConfirm();
    document.getElementById('main-dashboard').classList.add('hidden');
    document.getElementById('auth-container').classList.remove('hidden');
}


function processStudent() {
    const data = {
        id: document.getElementById('st-id').value,
        name: document.getElementById('st-name').value,
        course: document.getElementById('st-course').value,
        year: document.getElementById('st-year').value,
        age: document.getElementById('st-age').value
    };

    if(Object.values(data).some(v => v === "")) return showNotice("All fields required", true);

    if(editIndex === -1) {
        students.push(data);
        showNotice("Student Added");
    } else {
        students[editIndex] = data;
        showNotice("Student Updated");
    }
    
    localStorage.setItem('students', JSON.stringify(students));
    resetForm();
    renderTable();
}

function renderTable(data = students) {
    const list = document.getElementById('student-list');
    list.innerHTML = "";
    data.forEach((s, i) => {
        list.innerHTML += `
            <tr>
                <td>${s.id}</td>
                <td>${s.name}</td>
                <td>${s.course}</td>
                <td>${s.year}</td>
                <td>${s.age}</td>
                <td>
                    <button onclick="startEdit(${i})" style="background:#ffc107; color:black; width:auto">Edit</button>
                    <button onclick="deleteStudent(${i})" style="background:#dc3545; width:auto">Delete</button>
                </td>
            </tr>`;
    });
}

function filterStudents() {
    const val = document.getElementById('search-bar').value.toLowerCase();
    const filtered = students.filter(s => 
        s.name.toLowerCase().includes(val) || 
        s.id.toLowerCase().includes(val) || 
        s.year.toLowerCase().includes(val) || 
        s.course.toLowerCase().includes(val)
    );
    renderTable(filtered);
}

function startEdit(i) {
    editIndex = i;
    const s = students[i];
    document.getElementById('st-id').value = s.id;
    document.getElementById('st-name').value = s.name;
    document.getElementById('st-course').value = s.course;
    document.getElementById('st-year').value = s.year;
    document.getElementById('st-age').value = s.age;
    
    document.getElementById('form-mode').textContent = "Edit Student";
    document.getElementById('cancel-edit').classList.remove('hidden');
}

function resetForm() {
    editIndex = -1;
    document.getElementById('form-mode').textContent = "Add Student";
    document.querySelectorAll('.form-area input').forEach(i => i.value = "");
    document.getElementById('cancel-edit').classList.add('hidden');
}

function deleteStudent(i) {
    students.splice(i, 1);
    localStorage.setItem('students', JSON.stringify(students));
    renderTable();
    showNotice("Record Deleted", true);
}
