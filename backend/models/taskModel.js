import pool from "../config/db.js";

export const createTask = async (title, description) => {
  const result = await pool.query(
    "INSERT INTO tasks (title, description) VALUES ($1,$2) RETURNING *",
    [title, description]
  );
  return result.rows[0];
};

export const getAllTasks = async () => {
  const result = await pool.query(
    "SELECT * FROM tasks WHERE deleted_at IS NULL ORDER BY created_at DESC"
  );
  return result.rows;
};

export const getTaskById = async (id) => {
  const result = await pool.query(
    "SELECT * FROM tasks WHERE id=$1 AND deleted_at IS NULL",
    [id]
  );
  return result.rows[0];
};

export const updateTask = async (id, title, description, status) => {
  const result = await pool.query(
    `UPDATE tasks 
     SET title=$1, description=$2, status=$3, updated_at=NOW()
     WHERE id=$4
     RETURNING *`,
    [title, description, status, id]
  );
  return result.rows[0];
};

export const deleteTask = async (id) => {
  const result = await pool.query(
    "UPDATE tasks SET deleted_at=NOW() WHERE id=$1",
    [id]
  );
  return result;
};

export const markCompleted = async (id) => {
  const result = await pool.query(
    "UPDATE tasks SET status='completed', updated_at=NOW() WHERE id=$1 RETURNING *",
    [id]
  );
  return result.rows[0];
};