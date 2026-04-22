// import "../App.css";
import "./Styles/Cards.css";
import React, { useState } from "react";
import MathJaxComponent from "./MathJaxComponent";

const Answer_card = ({ answerText }) => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleSolution = () => {
    setIsOpen(!isOpen);
  };
  const components = MathJaxComponent(answerText);

  if (isOpen)
    return (
      <div
        onClick={toggleSolution}
        className="answer-card button-answer opened-solution"
      >
        <section>
          <span>
            Решение <i className="fa fa-angle-up" aria-hidden="true"></i>
            <br />
          </span>
          <br />
          <span classname="solution">{components}</span>
        </section>
      </div>
    );
  return (
    <span
      onClick={toggleSolution}
      className="answer-card closed-solution button-answer"
    >
      <span>
        Решение <i className="fa fa-angle-down" aria-hidden="true"></i>
      </span>
    </span>
  );
};
export default Answer_card;
