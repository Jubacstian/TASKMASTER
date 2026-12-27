const STORAGE_KEY = "taskmaster.tasks.v1";

/** Read and validate persisted tasks. Invalid JSON is handled without crashing the app. */
export function loadTasks() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(isValidTask);
  } catch {
    return [];
  }
}

export function saveTasks(tasks) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

function isValidTask(task) {
  return task && typeof task.id === "string"
    && typeof task.title === "string"
    && ["pending", "in-progress", "completed"].includes(task.status)
    && ["low", "medium", "high"].includes(task.priority);
}

export const storageKey = STORAGE_KEY;