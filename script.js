document.addEventListener("DOMContentLoaded", () => {
  // --- Select DOM Elements ---
  const addButton = document.getElementById("add-task-btn");
  const taskInput = document.getElementById("task-input");
  const taskList = document.getElementById("task-list");

  // --- Helper Function: Update Local Storage ---
  /**
   * Saves the current list of tasks to Local Storage.
   * @param {string[]} tasksArray - The array of task strings to save.
   */
  function saveTasksToLocalStorage(tasksArray) {
    localStorage.setItem("tasks", JSON.stringify(tasksArray));
  }

  // --- Function to Add Task (Modified for Persistence) ---
  /**
   * Adds a task to the DOM and optionally saves it to Local Storage.
   * @param {string} taskText - The text of the new task.
   * @param {boolean} save - If true, saves the task to Local Storage (default: true).
   */
  function addTask(taskText, save = true) {
    // Use the taskText provided, which is trimmed at the input stage if 'save' is true.
    if (taskText === "") {
      alert("Please enter a task to add.");
      return;
    }

    // --- Task Creation and Removal Logic ---
    const listItem = document.createElement("li");
    listItem.textContent = taskText;

    const removeButton = document.createElement("button");
    removeButton.textContent = "Remove";
    removeButton.className = "remove-btn";

    // Assign removal logic to the button
    removeButton.onclick = function () {
      // Remove the task from the DOM
      taskList.removeChild(listItem);

      // --- Implement Task Removal with Local Storage Update ---
      // 1. Retrieve the current tasks array from Local Storage
      const storedTasks = JSON.parse(localStorage.getItem("tasks") || "[]");

      // 2. Find the index of the task to remove
      // Note: We use the taskText from the DOM element (or closure) for accurate removal.
      const index = storedTasks.indexOf(taskText);

      // 3. If the task is found, remove it from the array
      if (index > -1) {
        storedTasks.splice(index, 1);
      }

      // 4. Update Local Storage
      saveTasksToLocalStorage(storedTasks);
    };

    // Append elements to the list item
    listItem.appendChild(removeButton);
    taskList.appendChild(listItem);

    // --- Update Task Addition Functionality (Saving) ---
    if (save) {
      // 1. Retrieve the current tasks array
      const storedTasks = JSON.parse(localStorage.getItem("tasks") || "[]");

      // 2. Add the new task text
      storedTasks.push(taskText);

      // 3. Save the updated array back to Local Storage
      saveTasksToLocalStorage(storedTasks);

      // Clear the input field only when manually adding a new task
      taskInput.value = "";
    }
  }

  // --- Function to Load Tasks from Local Storage ---
  function loadTasks() {
    // Retrieve and parse the stored tasks, defaulting to an empty array if none exist
    const storedTasks = JSON.parse(localStorage.getItem("tasks") || "[]");

    // Loop through the array and add each task to the DOM
    storedTasks.forEach((taskText) => {
      // Call addTask, passing 'false' for the 'save' parameter
      // to avoid saving the task back to Local Storage and creating duplicates
      addTask(taskText, false);
    });
  }

  // --- Attach Event Listeners and Invoke Load Function ---

  // Load tasks immediately when the DOM is ready
  loadTasks();

  // Event listener for adding tasks via button click
  addButton.addEventListener("click", () => {
    // Pass the trimmed input value to addTask
    addTask(taskInput.value.trim());
  });

  // Event listener for adding tasks via 'Enter' key press
  taskInput.addEventListener("keypress", (event) => {
    if (event.key === "Enter") {
      // Pass the trimmed input value to addTask
      addTask(taskInput.value.trim());
    }
  });
});
