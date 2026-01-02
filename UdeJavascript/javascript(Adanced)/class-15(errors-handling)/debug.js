// Learn how to debug your code

// TODO: To-Do List App, you can add new task, or remove or delete existing tasks

const tasks = [];

// add tasks function

function addTask (task) {
    if(!task) throw new Error("Task cannot be empty");
    tasks.push(task);

    console.log("Task added: ",task )
}

// delete tasks function

function deleteTask (index) {
    if(index < 0 || index >= tasks.length){
        throw new Error("Invalid task index");
    }

    tasks.splice(index, 1) // logical bug

    console.log("Task deleted!")
}

try {
    addTask("Learn JavaScript")
    addTask("Practice Error Handling")
    deleteTask(1) //erorr
} catch (error) {
    console.error(error.message)
} finally {
console.log("Current task: ", tasks)
}

