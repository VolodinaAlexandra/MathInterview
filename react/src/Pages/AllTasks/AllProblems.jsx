import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import TaskCondition from "../../Components/TaskCondition";
import { useGetAllProblems } from "../../Functions/useGetAllProblems";
import Header from "../../Components/Header";
import ButtonTaskTag from "../../Components/ButtonTaskTag";
import "../../App.css";
import "./AllProblems.css";
import "../../Components/Styles/Cards.css";
import "../../Components/Styles/ProblemFilters.css";

const AllProblems = () => {
  const search = useLocation().search;
  const navigate = useNavigate();
  const topicFilter = new URLSearchParams(search).get("topic");
  const sourceFilter = new URLSearchParams(search).get("source");
  const { problems, loading } = useGetAllProblems(topicFilter, sourceFilter);

  const [topics, setTopics] = useState([]);
  const [sources, setSources] = useState([]);
  const [currentTopic, setCurrentTopic] = useState(topicFilter || "");
  const [currentSource, setCurrentSource] = useState(sourceFilter || "");

  useEffect(() => {
    fetch('http://localhost:8000/api/problems/topic')
      .then(res => res.json())
      .then(data => {setTopics(data);})
      .catch(error => {
        setTopics([{"id": 1, "name": "Google"},
          {"id": 2, "name": "Microsoft"},
          {"id": 3, "name": "Amazon"},
          {"id": 4, "name": "Т-Банк"}
        ]);
      });

    fetch('http://localhost:8000/api/problems/source')
      .then(res => res.json())
      .then(data => {setSources(data);})
      .catch(error => {
        setSources([{"id": 1, "name": "Теория чисел"},
          {"id": 2, "name": "Головоломка"},
          {"id": 3, "name": "Вероятность"}
        ]);
      });
    });

  const handleFilterChange = (type, value) => {
    const params = new URLSearchParams(search);
    if (value) {
      params.set(type, value);
    } else {
      params.delete(type);
    }
    navigate(`?${params.toString()}`);
    navigate(0);
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner"></div>
      </div>
    );
  }

  return (
    <>
      <Header />
      <main className="main-container">
        <section id="body">
          <div className="filter-bar">
            <div className="filter-group">
              <label htmlFor="topic-filter">Фильтр по темам</label>
              <div className="dropdown-wrapper">
                <select
                  id="topic-filter"
                  className="dropdown"
                  value={currentTopic}
                  onChange={(e) => {
                    setCurrentTopic(e.target.value);
                    handleFilterChange("topic", e.target.value);
                  }}
                >
                  <option value="">Все тематики</option>
                  {topics.map((t) => (
                    <option key={t.id} value={t.name}>
                      {t.name}
                    </option>
                  ))}
                </select>
                <i className="fa-duotone fa-solid fa-angle-down select-icon"></i>
              </div>
            </div>

            <div className="filter-group">
              <label htmlFor="source-filter">Фильтр по источникам</label>
              <div className="dropdown-wrapper">
                <select
                  id="source-filter"
                  className="dropdown"
                  value={currentSource}
                  onChange={(e) => {
                    setCurrentSource(e.target.value);
                    handleFilterChange("source", e.target.value);
                  }}
                >
                  <option value="">Все источники</option>
                  {sources.map((s) => (
                    <option key={s.id} value={s.name}>
                      {s.name}
                    </option>
                  ))}
                </select>
                <i className="fa-duotone fa-solid fa-angle-down select-icon"></i>
              </div>
            </div>
          </div>

          <div className="solution">
            {problems &&
              problems.map((problem) => (
                <div key={problem.id} className="task-card">
                  <TaskCondition problem={problem}/>
                </div>
              ))}
          </div>
        </section>
      </main>
    </>
  );
};

export default AllProblems;
