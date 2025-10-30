// --- FORM VALIDATION ---
document.getElementById("contactForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();
  const status = document.getElementById("formStatus");

  const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;

  if (name === "" || email === "" || message === "") {
    status.textContent = "❌ Please fill in all fields!";
    status.style.color = "red";
  } else if (!email.match(emailPattern)) {
    status.textContent = "⚠️ Please enter a valid email address!";
    status.style.color = "orange";
  } else {
    status.textContent = "✅ Form submitted successfully!";
    status.style.color = "green";
    document.getElementById("contactForm").reset();
  }
});

// --- TO-DO LIST FUNCTIONALITY ---
document.getElementById("addTask").addEventListener("click", function () {
  const taskInput = document.getElementById("taskInput");
  const taskList = document.getElementById("taskList");
  const taskText = taskInput.value.trim();

  if (taskText === "") return alert("Please enter a task!");

  const li = document.createElement("li");
  li.textContent = taskText;

  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "Delete";
  deleteBtn.addEventListener("click", function () {
    li.remove();
  });

  li.appendChild(deleteBtn);
  taskList.appendChild(li);
  taskInput.value = "";
});
