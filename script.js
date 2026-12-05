function addTask(){
    let input = document.getElementById("taskInput");
    let taskText = input.value.trim();

    if(taskText ===""){
        alert("Please enter a task!");
        return;
    }

    let taskList = document.getElementById("taskList");
    let taskItem = document.createElement("li");
    taskItem.textContent = taskText;

    let completeButton = document.createElement("button");
    completeButton.textContent = "Complete";
    completeButton.onclick = function(){
        taskItem.classList.toggle("completed");
    }

    taskItem.appendChild(completeButton);
    taskList.appendChild(taskItem);

    input.value ="";

}