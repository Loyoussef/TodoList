import { deleteProject, addTask } from "./addTask.js";



let tasks = [];
function renderTask (project){

   const projectTasks = document.querySelector(`[data-id="${project.id}"]`);
    
   const taskCard = document.createElement("div");
   taskCard.classList.add("task-card");
   taskCard.setAttribute("data-id", crypto.randomUUID());

   
   const taskTitle = document.createElement("h4");
   const task = prompt("Task title:");
   if (!task) return; // cancelled or empty
   taskTitle.textContent = task;
   
   const taskDeleteBtn = document.createElement("button");
   taskDeleteBtn.textContent = "Delete";
   taskDeleteBtn.classList.add("task-delete-btn");
   taskDeleteBtn.addEventListener("click", () => {
      taskCard.remove();
      deleteProject(project);
    });

   const checkbox = document.createElement("input");
   checkbox.type = "checkbox";
   checkbox.classList.add("task-checkbox");
   checkbox.addEventListener("change", () => {
      data.isChecked = checkbox.checked;
   });
   
   let data = [{
     projectId: project.id,
     taskId: taskCard.dataset.id,
     taskTitle: task,
     isChecked: checkbox.checked,
   }]

   tasks.push(data);
   addTask(data);

   taskCard.appendChild(checkbox);
   taskCard.appendChild(taskTitle);
   taskCard.appendChild(taskDeleteBtn); 
   projectTasks.appendChild(taskCard);

}

export { renderTask };  
