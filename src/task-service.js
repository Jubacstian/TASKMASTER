const VALID_STATUSES = ["pending", "in-progress", "completed"];
const VALID_PRIORITIES = ["low", "medium", "high"];

export function validateTask(input) {
  const title = String(input.title ?? "").trim();
  if (!title) throw new Error("El título es obligatorio.");
  if (title.length > 100) throw new Error("El título no puede superar 100 caracteres.");
  const description = String(input.description ?? "").trim();
  if (description.length > 500) throw new Error("La descripción no puede superar 500 caracteres.");
  if (!VALID_STATUSES.includes(input.status)) throw new Error("El estado seleccionado no es válido.");
  if (!VALID_PRIORITIES.includes(input.priority)) throw new Error("La prioridad seleccionada no es válida.");
  const dueDate = input.dueDate || "";
  if (dueDate && !/^\d{4}-\d{2}-\d{2}$/.test(dueDate)) throw new Error("La fecha límite no es válida.");
  return { title, description, status: input.status, priority: input.priority, dueDate };
}

export function createTask(input, now = new Date()) {
  const valid = validateTask(input);
  return { id: crypto.randomUUID(), ...valid, createdAt: now.toISOString(), updatedAt: now.toISOString() };
}

export function updateTask(tasks, id, input, now = new Date()) {
  const valid = validateTask(input);
  let found = false;
  const updated = tasks.map(task => {
    if (task.id !== id) return task;
    found = true;
    return { ...task, ...valid, updatedAt: now.toISOString() };
  });
  if (!found) throw new Error("No se encontró la tarea que deseas actualizar.");
  return updated;
}

export function deleteTask(tasks, id) {
  return tasks.filter(task => task.id !== id);
}

export function getTaskStats(tasks) {
  const total = tasks.length;
  const completed = tasks.filter(t => t.status === "completed").length;
  return {
    total,
    pending: tasks.filter(t => t.status === "pending").length,
    inProgress: tasks.filter(t => t.status === "in-progress").length,
    completed,
    completionRate: total ? Math.round((completed / total) * 100) : 0
  };
}

export function filterTasks(tasks, { view = "all", status = "all", priority = "all", query = "", today = new Date() } = {}) {
  const normalizedQuery = query.trim().toLocaleLowerCase("es");
  const todayString = toDateString(today);
  return tasks.filter(task => {
    if (view === "today" && task.dueDate !== todayString) return false;
    if (view === "upcoming" && (!task.dueDate || task.dueDate <= todayString || task.status === "completed")) return false;
    if (view === "completed" && task.status !== "completed") return false;
    if (status !== "all" && task.status !== status) return false;
    if (priority !== "all" && task.priority !== priority) return false;
    if (normalizedQuery && !`${task.title} ${task.description}`.toLocaleLowerCase("es").includes(normalizedQuery)) return false;
    return true;
  }).sort((a, b) => {
    const dateA = a.dueDate || "9999-12-31";
    const dateB = b.dueDate || "9999-12-31";
    return dateA.localeCompare(dateB) || b.createdAt.localeCompare(a.createdAt);
  });
}

export function toDateString(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}