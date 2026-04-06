import { renderTask } from './renderTasks.js';   
import { deleteProject } from "./addTask.js";


function renderProject (project){
    const container = document.getElementById("container");

    const projectCard = document.createElement("div");
    projectCard.classList.add("project-card");
    projectCard.setAttribute("data-id", project.id);
    
    const projectInfo = document.createElement("div");
    projectInfo.classList.add("project-info"); 
    
    const projectTitle = document.createElement("h2");
    projectTitle.textContent = project.title;
    projectInfo.appendChild(projectTitle);

    const projectDescription = document.createElement("p");
    projectDescription.textContent = `Description: ${project.description}`;
    projectInfo.appendChild(projectDescription);

    const projectDueDate = document.createElement("p");
    projectDueDate.textContent = `Due Date: ${project.dueDate}`;
    projectInfo.appendChild(projectDueDate);

    const projectPriority = document.createElement("p");
    projectPriority.textContent = `Priority: ${project.priority}`;
    projectInfo.appendChild(projectPriority);       

    const cardButtons = document.createElement("div");
    cardButtons.classList.add("card-buttons");
    
    const addTodoBtn = document.createElement("button");
    addTodoBtn.classList.add("add-todo-btn");
    addTodoBtn.textContent = "Add Task";
    addTodoBtn.addEventListener("click", () => {
      renderTask(project);
    });
    cardButtons.appendChild(addTodoBtn);

    const addEditPriorityBtn = document.createElement("select");
    addEditPriorityBtn.id = "priority";
    addEditPriorityBtn.innerHTML = `    
    <option value="low">Low</option>
    <option value="medium">Medium</option>
    <option value="high">High</option>
    `;
    addEditPriorityBtn.value = project.priority;
    addEditPriorityBtn.addEventListener("change", (e) => {
      project.priority = e.target.value;
      projectPriority.textContent = `Priority: ${project.priority}`;
    });
    cardButtons.appendChild(addEditPriorityBtn);

    const addDeleteBtn = document.createElement("button");
    addDeleteBtn.classList.add("delete-btn");
    addDeleteBtn.textContent = "Delete Project";
    addDeleteBtn.addEventListener("click", () => {
      projectCard.remove();
      deleteProject(project);
    });
    cardButtons.appendChild(addDeleteBtn);
    
    projectCard.appendChild(projectInfo);
    projectCard.appendChild(projectTitle);
    projectCard.appendChild(projectDescription);
    projectCard.appendChild(projectDueDate);
    projectCard.appendChild(projectPriority);       
    projectCard.appendChild(cardButtons);
    container.appendChild(projectCard);
}
export default renderProject;