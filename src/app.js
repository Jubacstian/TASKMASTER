import { loadTasks, saveTasks } from "./storage.js";
import { createTask, updateTask, deleteTask, getTaskStats, filterTasks, toDateString } from "./task-service.js";

let tasks = loadTasks();
let currentView = "all";
let toastTimer;

const $ = selector => document.querySelector(selector);
const elements = {
  list: $("#task-list"), empty: $("#empty-state"), dialog: $("#task-dialog"),
  form: $("#task-form"), title: $("#task-title"), description: $("#task-description"),
  priority: $("#task-priority"), status: $("#task-status"), dueDate: $("#task-due-date"),
  id: $("#task-id"), error: $("#form-error"), search: $("#search-input"),
  statusFilter: $("#status-filter"), priorityFilter: $("#priority-filter")
};

const labels = {
  status: { pending: "Pendiente", "in-progress": "En progreso", completed: "Completada" },
  priority: { low: "Baja", medium: "Media", high: "Alta" }
};

function persistAndRender() {
  try {
    saveTasks(tasks);
    render();
  } catch {
    showToast("No fue posible guardar los cambios. Revisa el almacenamiento del navegador.", true);
  }
}

function render() {
  const stats = getTaskStats(tasks);
  $("#stat-total").textContent = stats.total;
  $("#stat-pending").textContent = stats.pending;
  $("#stat-progress").textContent = stats.inProgress;
  $("#stat-completed").textContent = stats.completed;
  $("#completion-rate").textContent = `${stats.completionRate}%`;
  $("#progress-fill").style.width = `${stats.completionRate}%`;

  const visible = filterTasks(tasks, {
    view: currentView, status: elements.statusFilter.value,
    priority: elements.priorityFilter.value, query: elements.search.value
  });
  elements.list.replaceChildren();
  elements.empty.hidden = visible.length > 0;
  elements.list.hidden = visible.length === 0;
  $("#visible-count").textContent = `${visible.length} ${visible.length === 1 ? "tarea" : "tareas"}`;

  visible.forEach(task => elements.list.append(createTaskElement(task)));
}

function createTaskElement(task) {
  const article = document.createElement("article");
  article.className = `task-item ${task.status === "completed" ? "is-completed" : ""}`;

  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.className = "task-checkbox";
  checkbox.checked = task.status === "completed";
  checkbox.setAttribute("aria-label", `Marcar ${task.title} como ${checkbox.checked ? "pendiente" : "completada"}`);
  checkbox.addEventListener("change", () => {
    tasks = updateTask(tasks, task.id, { ...task, status: checkbox.checked ? "completed" : "pending" });
    persistAndRender();
  });

  const content = document.createElement("div");
  content.className = "task-content";
  const title = document.createElement("h3");
  title.textContent = task.title;
  const description = document.createElement("p");
  description.className = "task-description";
  description.textContent = task.description || "Sin descripción";
  content.append(title, description);

  const meta = document.createElement("div");
  meta.className = "task-meta";
  const priority = document.createElement("span");
  priority.className = `priority-tag priority-${task.priority}`;
  priority.textContent = `● ${labels.priority[task.priority]}`;
  const status = document.createElement("span");
  status.className = `status-tag status-${task.status}`;
  status.textContent = labels.status[task.status];
  meta.append(priority, status);
  if (task.dueDate) {
    const due = document.createElement("span");
    due.className = `due-date ${task.dueDate < toDateString(new Date()) && task.status !== "completed" ? "overdue" : ""}`;
    due.textContent = `◷ ${formatDate(task.dueDate)}`;
    meta.append(due);
  }

  const actions = document.createElement("div");
  actions.className = "task-actions";
  const edit = document.createElement("button");
  edit.className = "icon-button"; edit.type = "button"; edit.textContent = "✎";
  edit.setAttribute("aria-label", `Editar ${task.title}`);
  edit.addEventListener("click", () => openDialog(task));
  const remove = document.createElement("button");
  remove.className = "icon-button danger"; remove.type = "button"; remove.textContent = "⌫";
  remove.setAttribute("aria-label", `Eliminar ${task.title}`);
  remove.addEventListener("click", () => {
    if (window.confirm(`¿Deseas eliminar la tarea "${task.title}"?`)) {
      tasks = deleteTask(tasks, task.id); persistAndRender(); showToast("Tarea eliminada.");
    }
  });
  actions.append(edit, remove);
  article.append(checkbox, content, meta, actions);
  return article;
}

function formatDate(value) {
  return new Intl.DateTimeFormat("es-CO", { day: "2-digit", month: "short" }).format(new Date(`${value}T12:00:00`));
}

function openDialog(task = null) {
  elements.form.reset();
  elements.error.textContent = "";
  elements.id.value = task?.id || "";
  $("#dialog-title").textContent = task ? "Editar tarea" : "Nueva tarea";
  elements.title.value = task?.title || "";
  elements.description.value = task?.description || "";
  elements.priority.value = task?.priority || "medium";
  elements.status.value = task?.status || "pending";
  elements.dueDate.value = task?.dueDate || "";
  elements.dialog.showModal();
  elements.title.focus();
}

function closeDialog() {
  elements.dialog.close();
  elements.error.textContent = "";
}

function showToast(message, isError = false) {
  const toast = $("#toast");
  toast.textContent = message;
  toast.classList.toggle("toast-error", isError);
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2800);
}

function updateView(view) {
  currentView = view;
  const titles = { all: "Todas las tareas", today: "Para hoy", upcoming: "Próximas tareas", completed: "Completadas" };
  $("#page-title").textContent = titles[view];
  document.querySelectorAll(".nav-item").forEach(button => button.classList.toggle("active", button.dataset.view === view));
  render();
}

$("#add-task-button").addEventListener("click", () => openDialog());
$("#empty-add-button").addEventListener("click", () => openDialog());
$("#close-dialog").addEventListener("click", closeDialog);
$("#cancel-dialog").addEventListener("click", closeDialog);
document.querySelectorAll(".nav-item").forEach(button => button.addEventListener("click", () => updateView(button.dataset.view)));
elements.search.addEventListener("input", render);
elements.statusFilter.addEventListener("change", render);
elements.priorityFilter.addEventListener("change", render);

elements.form.addEventListener("submit", event => {
  event.preventDefault();
  const input = {
    title: elements.title.value, description: elements.description.value,
    priority: elements.priority.value, status: elements.status.value, dueDate: elements.dueDate.value
  };
  try {
    if (elements.id.value) tasks = updateTask(tasks, elements.id.value, input);
    else tasks = [createTask(input), ...tasks];
    persistAndRender();
    closeDialog();
    showToast(elements.id.value ? "Tarea actualizada correctamente." : "Tarea creada correctamente.");
  } catch (error) {
    elements.error.textContent = error.message;
  }
});

$("#date-chip").textContent = new Intl.DateTimeFormat("es-CO", { weekday: "long", day: "numeric", month: "long" }).format(new Date());
$("#today-label").textContent = "Organiza tus prioridades y avanza con intención.";
render();