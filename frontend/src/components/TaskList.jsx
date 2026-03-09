import TaskItem from "./TaskItem";

function TaskList({ tasks, fetchTasks, setEditingTask }) {

  return (
    <div>

      {tasks.map((task) => (

        <TaskItem
          key={task.id}
          task={task}
          fetchTasks={fetchTasks}
          setEditingTask={setEditingTask}
        />

      ))}

    </div>
  );
}

export default TaskList;