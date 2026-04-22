import MathJaxComponent from "./MathJaxComponent";
import { Link, useLocation } from "react-router-dom";
import "./Styles/Cards.css";

function TaskCondition({ problem }) {
  const components = MathJaxComponent(problem.condition);
  const location = useLocation();
  const isTaskDetailPage = location.pathname.includes('/task/');

  return (
    <div className={`task-card ${isTaskDetailPage ? 'task-detail-page' : ''}`}>
      <div className="task-header">
        {problem.name}
      </div>
      <div className="task-content">
        {components}
      </div>
      {!isTaskDetailPage && (
        <div className="task-footer">
          <Link to={`/task/${problem.id}`} className="view-task-button">
            Перейти к задаче
          </Link>
        </div>
      )}
    </div>
  );
}

export default TaskCondition;
