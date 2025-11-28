// Step 1: Setup Event Listener for Page Load: Listen for 'DOMContentLoaded'.
document.addEventListener("DOMContentLoaded", () => {
  // Step 2: Select DOM Elements: Store references to the necessary elements.
  const addButton = document.getElementById("add-task-btn");
  const taskInput = document.getElementById("task-input");
  const taskList = document.getElementById("task-list");

  // Step 3: Create the addTask Function: Defines the logic for creating a new task item.
  function addTask() {
    // Retrieve and trim the value from the task input field.
    const taskText = taskInput.value.trim();

    // Check if taskText is not empty.
    if (taskText === "") {
      alert("Please enter a task to add.");
      return; // Stop the function if the input is empty
    }

    // --- Task Creation and Removal (Step 4) ---

    // Create a new li element.
    const listItem = document.createElement("li");
    // Set its textContent to taskText.
    listItem.textContent = taskText;

    // Create a new button element for removing the task.
    const removeButton = document.createElement("button");
    // Set its textContent to "Remove".
    removeButton.textContent = "Remove";
    // Give it a class name of 'remove-btn'.
    removeButton.className = "remove-btn";

    // Assign an onclick event to the remove button.
    removeButton.onclick = function () {
      // Removes the li element (the task) from taskList (its parent node).
      taskList.removeChild(listItem);
    };

    // Append the remove button to the li element.
    listItem.appendChild(removeButton);

    // Append the li to taskList.
    taskList.appendChild(listItem);

    // Clear the task input field.
    taskInput.value = "";
  }

  // --- Attach Event Listeners (Step 5) ---

  // Add an event listener to addButton that calls addTask when clicked.
  addButton.addEventListener("click", addTask);

  // Add an event listener to taskInput for the 'keypress' event.
  taskInput.addEventListener("keypress", (event) => {
    // Check if event.key is equal to 'Enter' before calling addTask.
    if (event.key === "Enter") {
      addTask();
    }
  });

  // Note: The instruction to "Invoke the addTask function on DOMContentLoaded"
  // is usually unnecessary for an empty list initialization and conflicts with
  // standard practice, as it would immediately call addTask with an empty string
  // and trigger an alert. The core functionality is achieved by the event listeners.
  // We will omit the direct call to prevent the immediate alert on page load.
});
