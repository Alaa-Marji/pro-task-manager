export function addTask(tasks, title) {
  if (!title || title.trim() === "") {
    throw new Error("عنوان المهمة لا يمكن أن يكون فارغاً");
  }
  return [...tasks, { id: Date.now(), title: title.trim(), completed: false }];
}

export function toggleTask(tasks, id) {
  return tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t);
}
