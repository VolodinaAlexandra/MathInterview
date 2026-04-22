import { client } from '../models/db.js';

export const getAllSources = async (req, res) => {
    try {
      let query = "SELECT * FROM sources";
      const values = [];
  
      const response = await client.query(query, values);
      res.status(200).json(response.rows);
    } catch (error) {
      console.error("Ошибка при получении источников:", error);
      res.status(500).json({ message: "Ошибка сервера" });
    }
  };