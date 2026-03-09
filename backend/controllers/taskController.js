import * as Task from "../models/taskModel.js";
import { pool } from "../config/db.js";

export const createTask = async (req, res) => {
  try {
    const { title, description } = req.body;
    const task = await Task.createTask(title, description);
    res.json(task);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};



export const getAllTasks = async (req, res) => {
  try {
    const result = await pool.query(
      "SELECT * FROM tasks WHERE deleted_at IS NULL ORDER BY id DESC",
    );

    res.status(200).json(result.rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

export const getTaskById = async (req, res) => {
  try {
    const { id } = req.params;

    const result = await pool.query(
      "SELECT * FROM tasks WHERE id = $1 AND deleted_at IS NULL",
      [id],
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        message: "Task not found",
      });
    }

    res.status(200).json(result.rows[0]);
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: "Server error",
    });
  }
};

export const updateTask = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description, status } = req.body;

    const result = await pool.query(
      `UPDATE tasks
       SET title = $1,
           description = $2,
           status = $3,
           updated_at = CURRENT_TIMESTAMP
       WHERE id = $4 AND deleted_at IS NULL
       RETURNING *`,
      [title, description, status, id],
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        message: "Task not found",
      });
    }

    res.status(200).json({
      message: "Task updated successfully",
      task: result.rows[0],
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: "Server error",
    });
  }
};

export const deleteTask = async (req, res) => {
  await Task.deleteTask(req.params.id);
  res.json({ message: "Task deleted" });
};

export const markCompleted = async (req, res) => {
  const task = await Task.markCompleted(req.params.id);
  res.json(task);
};
