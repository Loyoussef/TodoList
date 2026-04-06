import { projects } from './index.js';

function addTask(tasks) { 
 tasks.forEach(task => {
   for (let project of projects) {
    if (task.projectId === project.id) {
        project.todos.push(task);
    }
   }
 });
 console.log(projects);

 localStorage.clear();
 localStorage.setItem('projects', JSON.stringify(projects));

}

function deleteProject(project){
    projects.splice(projects.indexOf(project), 1);
    console.log(projects);
    localStorage.clear();
    localStorage.setItem('projects', JSON.stringify(projects));
}


export { deleteProject, addTask };

