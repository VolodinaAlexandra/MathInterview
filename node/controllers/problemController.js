import { client } from '../models/db.js';

export const getAllProblems = async (req, res) => {
  try {
    const filters = req.query;
    const keys = Object.keys(filters);

    let query = "SELECT * FROM problems";
    const values = [];

    if (keys.length > 0) {
      const conditions = keys.map((key, index) => {
        values.push(filters[key]);
        return `${key} = $${index + 1}`;
      });

      query += " WHERE " + conditions.join(" AND ");
    }

    const response = await client.query(query, values);
    res.status(200).json(response.rows);
  } catch (error) {
    console.error("Ошибка при получении задач:", error);
    res.status(500).json({ message: "Ошибка сервера" });
  }
};


export const addProblem = async (req, res) => {
  try {
    const { name, source, topic, condition, solution } = req.body;

    const response = await client.query(
      'INSERT INTO problems(name, condition, solution, source, topic) VALUES ($1, $2, $3, $4, $5)',
      [name, condition, solution, source, topic]
    );

    if (response) {
      res.status(200).send(req.body);
    } else {
      res.status(400).json({ message: 'Ошибка при добавлении проблемы' });
    }
  } catch (error) {
    res.status(500).send(error);
    console.log(error);
  }
};

export const deleteProblem = async (req, res) => {
  try {
    const { id } = req.params;

    const response = await client.query('DELETE FROM problems WHERE id = $1', [id]);

    if (response.rowCount > 0) {
      res.status(200).json({ message: `Задача с id ${id} удалена` });
    } else {
      res.status(404).json({ message: 'Задача не найдена' });
    }
  } catch (error) {
    res.status(500).send(error);
    console.log(error);
  }
};

export const updateProblem = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, source, topic, condition, solution } = req.body;

    const response = await client.query(
      `UPDATE problems 
       SET name = $1, source = $2, topic = $3, condition = $4, solution = $5 
       WHERE id = $6`,
      [name, source, topic, condition, solution, id]
    );

    if (response.rowCount > 0) {
      res.status(200).json({ message: `Задача с id ${id} обновлена` });
    } else {
      res.status(404).json({ message: 'Задача не найдена' });
    }
  } catch (error) {
    res.status(500).send(error);
    console.log(error);
  }
};