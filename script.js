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