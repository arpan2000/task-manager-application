function TaskItem({ task, fetchTasks, setEditingTask }) {
  const handleDelete = async () => {
    await fetch(`http://localhost:5000/api/tasks/${task.id}`, {
      method: "DELETE",
    });

    fetchTasks();
  };

  const toggleStatus = async () => {
    const newStatus = task.status === "pending" ? "completed" : "pending";

    try {
      const response = await fetch(
        `http://localhost:5000/api/tasks/${task.id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            title: task.title,
            description: task.description,
            status: newStatus,
          }),
        },
      );

      const data = await response.json();

      console.log("Updated Task:", data);

      fetchTasks(); // reload tasks from backend
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div style={{ border: "1px solid gray", padding: "10px", margin: "10px" }}>
      <h3>{task.title}</h3>

      <p>{task.description}</p>

      <p>Status: {task.status}</p>

      <button onClick={toggleStatus}>
        {task.status === "pending" ? "Mark Completed" : "Mark Pending"}
      </button>

      <br />
      <br />

      <button onClick={() => setEditingTask(task)}>Edit</button>

      <button onClick={handleDelete}>Delete</button>
    </div>
  );
}

export default TaskItem;
