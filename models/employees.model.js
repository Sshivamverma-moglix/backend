import db from "../database.js";

export const getAllEmployees = async () => {
  const [rows] = await db.query("SELECT * FROM employees");
  return rows;
};

export const getEmployeeById = async (id) => {
  const [rows] = await db.query("SELECT * FROM employees WHERE id = ?", [id]);
  return rows[0];
};

export const createEmployee = async (employee) => {
  const { name, email, designation, phone } = employee;
  const [result] = await db.query(
    "INSERT INTO employees (name, email, designation, phone) VALUES (?, ?, ?, ?)",
    [name, email, designation, phone]
  );
  return { id: result.insertId, ...employee };
};

export const updateEmployee = async (id, employee) => {
  const { name, email, designation, phone } = employee;
  await db.query(
    "UPDATE employees SET name=?, email=?, designation=?, phone=? WHERE id=?",
    [name, email, designation, phone, id]
  );
};

export const deleteEmployee = async (id) => {
  await db.query("DELETE FROM employees WHERE id = ?", [id]);
};
