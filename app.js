let signup = document.getElementById("signup")
let login = document.getElementById("login")
let togglebtn = document.getElementById("togglebtn")
let todo = document.getElementById("todo")

let signupform = false

function toogleform(){
    if(signupform){
    login.style.display = "none"
    todo.style.display = "none"
    signup.style.display = "block"
    signupform = false;
    togglebtn.textContent = "Login"
}   else {
    login.style.display = "block"
    signup.style.display = "none"
    todo.style.display = "none"
    signupform = true;
    togglebtn.textContent = "SignUp"
}   
}
toogleform()

function signupfunc() {
    let name = document.getElementById("name").value
    let number = document.getElementById("number").value
    let email = document.getElementById("email").value  
    let password = document.getElementById("password").value
    if (!name || !number || !email || !password) {
        alert("Please fill in all fields.")
        return;
    }
    localStorage.setItem("name", name)
    localStorage.setItem("number", number)
    localStorage.setItem("email", email)
    localStorage.setItem("password", password)
    let users = JSON.parse(localStorage.getItem("users")) || [];
    let userExists = users.find(user => user.email === email);
    if (userExists) {
        alert("User already exists.");
        return;
    }
    users.push({ name, number, email, password });
    localStorage.setItem("users", JSON.stringify(users));
    alert("Signup successful!");
    name = "";
    number = "";
    email = "";
    password = "";
};

function loginfunc() {
    let email = document.getElementById("email").value  
    let password = document.getElementById("password").value
    if(!email || !password){
        alert("please fill all fields")
    }
    let getemail = localStorage.getItem("email")
    let getpass = localStorage.getItem("password")
    if(getemail || getpass){
    login.style.display = "none"
    todo.style.display = "block"
    signup.style.display = "none"
}    else {
    login.style.display = "none"
    signup.style.display = "none"
    todo.style.display = "block"
    togglebtn.textContent = "logout"
}
}


//todo list code

function addtask() {
    let taskInput = document.getElementById("task");
    let taskContainer = document.getElementById("tasks");
    let task = taskInput.value.trim();
    if (task === "") {
      alert("Please enter a task.");
      return;
    }
    let div = document.createElement("div");
    let ul = document.createElement("ul");
    let li = document.createElement("li");
    let editBtn = document.createElement("button");
    let delBtn = document.createElement("button");
    let compbtn = document.createElement("button");
    li.innerHTML = task;
    editBtn.innerHTML = "Edit";
    delBtn.innerHTML = "Delete";
    compbtn.innerHTML = "Complete";
    div.appendChild(ul);
    ul.appendChild(li);
    ul.appendChild(editBtn);
    ul.appendChild(delBtn);
    ul.appendChild(compbtn);
    li.className = "task-item";
    editBtn.className = "task-button";
    delBtn.className = "task-button";
    compbtn.className = "task-button";
    taskContainer.appendChild(div);
    taskInput.value = "";
    delBtn.onclick = () => {
    div.remove();
    };
    compbtn.onclick = () => {
    li.style.textDecoration = "line-through";
    };
    editBtn.onclick = () => {
    let newTask = prompt("Edit your task:", li.textContent);
    if (newTask !== null && newTask.trim() !== "") {
    li.textContent = newTask;
    }
    }
    li.style.textAlign = "center";
    }