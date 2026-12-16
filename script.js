const k="todo-list-tasks";
const form=document.getElementById("taskf");
const input=document.getElementById("inp");
const errorMessage=document.getElementById("p");
const list=document.getElementById("tlist");
const counter=document.getElementById("c");
const emptyMessage=document.getElementById("m");
const filterButtons=document.querySelectorAll(".btnf");
let tasks=loadTasks();
let currentFilter="all";
let editingId=null; 
function loadTasks() {
  try {
    const saved=JSON.parse(localStorage.getItem(k));
    return Array.isArray(saved)?saved:[];
  } catch (error) {
    return [];
  }
}

function saveTasks() {
  try {
    localStorage.setItem(k, JSON.stringify(tasks));
  } catch (error) {
    console.warn("Sauvegarde impossible :", error);
  }
}

function addTask(rt) {
  const text=rt.trim();
  if (text=="") {
    errorMessage.textContent="Écris une tâche avant de l’ajouter.";
    input.focus();
    return;
  }

  tasks.push({id:Date.now(), text:text, done:false});
  saveTasks();
  input.value="";
  errorMessage.textContent="";
  render();
}

function toggleTask(id) {
  const task=tasks.find((item)=>item.id==id);
  if (task) {
    task.done=!task.done;
    saveTasks();
    render();
  }
}

function deleteTask(id) {
  tasks=tasks.filter((item)=>item.id!=id);
  saveTasks();
  render();
}

function startEditing(id) {
  editingId=id;
  render();
}

function stopEditing() {
  editingId=null;
  render();
}

function saveEdit(id, newText) {
  const task=tasks.find((item)=>item.id==id);
  if (task) {
    task.text=newText.trim();
    saveTasks();
  }
  stopEditing();
}

function setFilter(filter) {
  currentFilter=filter;
  filterButtons.forEach((button)=>{
    button.setAttribute("aria-pressed", String(button.dataset.filter === filter));
  });
  render();
}

function createButton(text, className, ariaLabel) {
  const button=document.createElement("button");
  button.type="button";
  button.className=className;
  button.textContent=text;
  if (ariaLabel) {
    button.setAttribute("aria-label", ariaLabel);
  }
  return button;
}

function createEditForm(task) {
  const editForm=document.createElement("form");
  editForm.className="edit-form";
  const field=document.createElement("input");
  field.type="text";
  field.className="edit-input";
  field.value=task.text;
  field.maxLength=120;
  field.setAttribute("aria-label","Modifier la tâche");
  const saveButton=document.createElement("button");
  saveButton.type="submit";
  saveButton.className="add-btn";
  saveButton.textContent="Enregistrer";
  editForm.append(field, saveButton, createButton("Annuler", "cancel-btn"));
  return editForm;
}

function createTaskItem(task) {
  const item=document.createElement("li");
  item.className=task.done ? "task task--done" : "task";
  item.dataset.id=task.id;
  if (task.id==editingId) {
    item.appendChild(createEditForm(task));
    return item;
  }
  const label=document.createElement("label");
  label.className="task-label";
  const checkbox=document.createElement("input");
  checkbox.type="checkbox";
  checkbox.checked=task.done;
  const text=document.createElement("span");
  text.className="task-text";
  text.textContent=task.text;
  label.append(checkbox, text);

  const actions=document.createElement("div");
  actions.className="task-actions";
  actions.append(
    createButton("Modifier","edit-btn","Modifier la tâche : " +task.text),
    createButton("Supprimer","delete-btn","Supprimer la tâche : " +task.text)
  );

  item.append(label, actions);
  return item;
}

function updateCounter() {
  const remaining=tasks.filter((task) => !task.done).length;

  if (remaining==0) {
    counter.textContent="Aucune tâche restante";
  } else {
    counter.textContent=remaining+(remaining==1?" tâche restante":" tâches restantes");
  }
}

function render() {
  const visibleTasks=tasks.filter((task) => {
    if (currentFilter=="active")
      return!task.done;
    if (currentFilter=="done")
      return task.done;
    return true;
  });

  list.replaceChildren(...visibleTasks.map(createTaskItem));
  updateCounter();

  const editField=list.querySelector(".edit-input");
  if (editField){
    editField.focus();
    editField.select();
  }

  emptyMessage.hidden=visibleTasks.length>0;
  emptyMessage.textContent=tasks.length==0
    ?"Aucune tâche pour le moment. Ajoute la première ci-dessus."
    :"Aucune tâche dans cette vue.";
}

function getTaskId(element) {
  return Number(element.closest(".task").dataset.id);
}

form.addEventListener("submit",(event)=>{
  event.preventDefault();
  addTask(input.value);
});

input.addEventListener("input",()=>{
  errorMessage.textContent="";
});

list.addEventListener("change",(event)=>{
  if (event.target.type=="checkbox") {
    toggleTask(getTaskId(event.target));
  }
});

list.addEventListener("click",(event)=>{
  const target=event.target;

  if (target.classList.contains("delete-btn")) {
    deleteTask(getTaskId(target));
  } else if (target.classList.contains("edit-btn")) {
    startEditing(getTaskId(target));
  } else if (target.classList.contains("cancel-btn")) {
    stopEditing();
  }
});

list.addEventListener("submit",(event)=>{
  event.preventDefault();
  const field = event.target.querySelector(".edit-input");
  if (field.value.trim()=="") {
    field.setCustomValidity("La tâche ne peut pas être vide.");
    field.reportValidity();
    return;
  }
  saveEdit(getTaskId(event.target),field.value);
});

list.addEventListener("input",(event)=>{
  if (event.target.classList.contains("edit-input")) {
    event.target.setCustomValidity("");
  }
});

list.addEventListener("keydown",(event)=>{
  if (event.key=="Escape" && editingId!==null) {
    stopEditing();
  }
});
filterButtons.forEach((button)=>{
  button.addEventListener("click", ()=>setFilter(button.dataset.filter));
});
render();