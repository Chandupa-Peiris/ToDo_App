
let tasksArray = [];

export function setData(data){
    // data should include: { taskId, taskName, taskTime }
    const entry = { ...data };
    tasksArray = [...tasksArray, entry];
    try {
        localStorage.setItem(entry.taskId, JSON.stringify(entry));
    } catch (e) {
        console.error('Failed to save task to localStorage', e);
    }
    console.log('Task added to storage', entry, tasksArray);
    
}

export function deleteTask(taskId){
    localStorage.removeItem(taskId);
    const index = tasksArray.findIndex(item => item.taskId === taskId);
    if (index > -1){
        tasksArray.splice(index, 1);
    }
}

console.log(tasksArray);

export {tasksArray, deleteTask}
