import { useParams } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import { useGetAllProblems } from "../../Functions/useGetAllProblems";
import Answer_card from "../../Components/Answer_card";
import TaskCondition from "../../Components/TaskCondition";
import React from "react";
import ButtonTaskNumber from "../../Components/ButtonTaskNumber";
import ButtonTaskTag from "../../Components/ButtonTaskTag";
import Header from "../../Components/Header";
import "../../Components/Styles/Cards.css";
import "./TaskPage.css";

const TaskPage = () => {
  const params = useParams();
  // const search = useLocation().search;
  // const topicFilter = new URLSearchParams(search).get('topic');
  // const sourceFilter = new URLSearchParams(search).get('source');
  const { problems, loading } = useGetAllProblems(null, null);
  if (loading) {
    return <div>Loading...</div>;
  }
  if (problems.length == 0) {
    useNavigate(`/tasks`);
  }
  const taskNumber = params.taskNumber;
  let currentProblem = problems.find((p) => p.id == taskNumber);
  if (currentProblem == null) {
    useNavigate(`/tasks`);
  }
  return (
    <>
      <Header />
      <main>
        <section className="body_problems">
          <span className="problemCard">
            <div className="problemSection">
              <TaskCondition
                problem = {currentProblem}
              />
              <Answer_card answerText={currentProblem.solution} />
              <div>
                <div style={{ display: "flex" }}>
                  <span className="answer-card">Тематика:</span>
                  <ButtonTaskTag
                    taskTagType={"topic"}
                    taskTagName={currentProblem.topic}
                  />
                </div>
                <div style={{ display: "flex" }}>
                  <span className="answer-card">Источник:</span>
                  <ButtonTaskTag
                    taskTagType={"source"}
                    taskTagName={currentProblem.source}
                  />
                </div>
              </div>
            </div>

            <div className="problemSidebar">
              {problems &&
                problems.map((problem) => (
                  <div key={problem.id}>
                    <ButtonTaskNumber problem={problem} />
                  </div>
                ))}
            </div>
          </span>
        </section>
      </main>
    </>
  );
};

export default TaskPage;
