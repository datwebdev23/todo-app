addBtn.addEventListener("click", function(){

    let taskText =
    todoInput.value;

    if(taskText === "") {
        alert("Please enter a task.");
        return;
    }

    let li =
    document.createElement("li");

    li.textContent =
    taskText;

    li.addEventListener("click", function(){
        li.classList.toggle("complete");
    });

    let deleteBtn =
    document.createElement("button");

    deleteBtn.textContent =
    "Delete";

    deleteBtn.addEventListener("click", function(event){
        event.stopPropagation(); 
        li.remove();
    });

    li.appendChild(deleteBtn);

    todoList.appendChild(li);

    todoInput.value = "";

});

console.log(localStorage.setItem("test", "Hello"));
console.log(localStorage.getItem("test"));

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

tasks.forEach(function(task){
    createTask(task);
});

addBtn.addEventListener("click", function(){

    let task = todoInput.value;

    console.log(task);

    if(task.trim()=== ""){
        alert("Please enter a task.");
        return;
    }

    tasks.push(task);

    localStorage.setItem(
        "tasks",
        JSON.stringify(tasks)
    );

    console.log(localStorage.getItem("tasks"));

});