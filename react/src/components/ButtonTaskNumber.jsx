import { useNavigate, useParams } from "react-router-dom";
import "../App.css";

const ButtonTaskNumber = ({ problem }) => {
  const navigate = useNavigate();
  const { taskNumber: currentTaskNumber } = useParams();
  const isActive = currentTaskNumber === problem.id.toString();

  const handleClick = () => {
    navigate(`/task/${problem.id}`);
  };

  return (
    <div 
      onClick={handleClick}
      className={`taskButton ${isActive ? 'active' : ''}`}
    >
      {problem.name}
    </div>
  );
};

export default ButtonTaskNumber;