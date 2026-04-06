import createProject from './createProject.js';
import renderProject from './renderProject.js';
import './style.css';       

let projects = [];

document.querySelector("#add-project-btn").addEventListener("click", () => {

  const title = prompt("Project title:");
  const description = prompt("Project description:");
  const dueDate = prompt("Project due date:");
  const priority = prompt("Project priority:");

  if (!title) return; 
  const project = new createProject(title, description, dueDate, priority);
  renderProject(project);
  projects.push(project);
});

export { projects };


