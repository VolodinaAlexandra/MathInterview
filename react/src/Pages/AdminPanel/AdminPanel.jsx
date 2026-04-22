import Header from "../../Components/Header";
import React, { useState } from "react";
import "./AdminPanel.css";
import axios from "axios";

const AdminPanel = () => {
  const [problem, setProblem] = useState({
    name: "",
    condition: "",
    solution: "",
    source: "",
    topic: "",
  });

  const createProblem = async () => {
    await axios
      .post("http://localhost:8000/api/problems/", problem, {
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
      })
      .then((response) => {
        setProblem({
          name: "",
          condition: "",
          solution: "",
          source: "",
          topic: "",
        });
        console.log(response);
        return alert(
          "Problem Created: " + `${JSON.stringify(response.data, null, 4)}`
        );
      })
      .catch((err) => {
        return alert(err);
      });
  };

  const onChangeForm = (e) => {
    if (e.target.name === "name") {
      setProblem({ ...problem, name: e.target.value });
    } else if (e.target.name === "condition") {
      setProblem({ ...problem, condition: e.target.value });
    } else if (e.target.name === "solution") {
      setProblem({ ...problem, solution: e.target.value });
    } else if (e.target.name === "source") {
      setProblem({ ...problem, source: e.target.value });
    } else if (e.target.name === "topic") {
      setProblem({ ...problem, topic: e.target.value });
    }
  };

  return (
    <div>
      <Header />
      <div>
        <div className="admin-panel-container">
          <h1>Создать задачу</h1>
          <form>
            <div>
              <div>
                <label>Название</label>
                <input
                  type="text"
                  value={problem.name}
                  onChange={(e) => onChangeForm(e)}
                  name="name"
                  id="name"
                  placeholder="Название"
                />
              </div>
              <div>
                <label>Источник</label>
                <input
                  type="text"
                  value={problem.source}
                  onChange={(e) => onChangeForm(e)}
                  name="source"
                  id="source"
                  placeholder="Источник"
                />
              </div>
              <div>
                <label>Тематика</label>
                <input
                  type="text"
                  value={problem.topic}
                  onChange={(e) => onChangeForm(e)}
                  name="topic"
                  id="topic"
                  placeholder="Тематика"
                />
              </div>
              <div>
                <label>Условие</label>
                <input
                  type="text"
                  value={problem.condition}
                  onChange={(e) => onChangeForm(e)}
                  name="condition"
                  id="condition"
                  placeholder="Условие"
                />
              </div>
              <div>
                <label>Решение</label>
                <input
                  type="text"
                  value={problem.solution}
                  onChange={(e) => onChangeForm(e)}
                  name="solution"
                  id="solution"
                  placeholder="Решение"
                />
              </div>
            </div>
            <button
              type="button"
              style={{ marginTop: "10px" }}
              onClick={() => createProblem()}
            >
              Создать
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AdminPanel;
