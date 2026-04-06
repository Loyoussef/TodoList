class createproject {
  constructor(title, description, dueDate, priority) {
    this.todos = [];
    this.id = crypto.randomUUID();
    this.title = title;
    this.description = description;
    this.dueDate = dueDate; 
    this.priority = priority;
  } 
}



export default createproject;
