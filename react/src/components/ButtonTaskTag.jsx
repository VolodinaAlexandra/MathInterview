import { useNavigate } from "react-router-dom";
import "../components/Styles/Cards.css";

const ButtonTaskTag = ({ taskTagType, taskTagName }) => {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate(`/tasks?${taskTagType}=${taskTagName}`);
  };

  const getIcon = () => {
    if (taskTagType === "topic") {
      return "📚"; // Book emoji for topics
    } else if (taskTagType === "source") {
      return "🏢"; // Building emoji for companies/sources
    }
    return "";
  };

  return (
    <span 
      onClick={handleClick}
      className="round-border"
      title={`Фильтровать по ${taskTagType === "topic" ? "теме" : "источнику"}`}
    >
      {getIcon()} {taskTagName}
    </span>
  );
};

export default ButtonTaskTag;