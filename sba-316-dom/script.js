
// STEP 1: Cache DOM elements

const taskForm = document.getElementById("task-form");
const taskInput = document.getElementById("task-input");
const taskList = document.getElementById("task-list");
const errorMessage = document.getElementById("error-message");


// STEP 2: Form submit event

taskForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const taskText = taskInput.value;

  // DOM-based validation
  if (taskText.length < 3) {
    errorMessage.textContent = "Task must be at least 3 characters long.";
    return;
  }

  errorMessage.textContent = "";

  
  // STEP 3: Create elements
 
  const li = document.createElement("li");

  const span = document.createElement("span");
  span.textContent = taskText;

  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "❌";

  // parent → children
  li.appendChild(span);
  li.appendChild(deleteBtn);

  // add to DOM
 const fragment = document.createDocumentFragment();
 fragment.appendChild(li);
 taskList.appendChild(fragment);



  
  // STEP 4: Event listeners
  
  span.addEventListener("click", function () {
    li.classList.toggle("completed");
  });

  deleteBtn.addEventListener("click", function () {
    taskList.removeChild(li);
  });

  
  // STEP 5: Iterate over elements
  
  highlightTasks();

 
  // STEP 6: BOM features
 
  alert("Task added!");
  console.log("Window width:", window.innerWidth);

  // clear input
  taskInput.value = "";
});


// STEP 7: Loop function

function highlightTasks() {
  const tasks = document.querySelectorAll("li");

  tasks.forEach(function (task) {
    task.style.backgroundColor = "#e0f7fa";
  });
}
