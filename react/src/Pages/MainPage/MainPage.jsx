import Header from "../../Components/Header";
import "../MainPage/MainPage.css";
import React, { useState } from "react";
import { Link } from "react-router-dom";
import HorizontalScroll from "./HorizontalScroll";

const MainPage = () => {
  const images = ["yandex.jpg", "microsoft.jpg", "google.jpg"];
  return (
    <>
      <div className="main-page-wrapper">
        <Header />
        <div className="slogan">
          <h1 className="slogan-h1">Работа мечты в твоих руках!</h1>
          <Link to="/tasks">
            <button className="prepare">Подготовиться к собеседованию</button>
          </Link>
        </div>
        <div className="description">
          <h1 className="description-h1">MathInterview</h1>
          <p className="description-p">
            - это бесплатный онлайн ресурс, который содержит математические
            задачи с собеседований в IT-компании по всему миру
          </p>
        </div>
        <div className="second">
          <h1 className="second-h1">
            Задания от каких компаний представлены на сайте?
          </h1>
          <HorizontalScroll images={images} />
        </div>

        <div className="abilities">
          <h1 className="abilities-h1">Возможности сайта</h1>
          <div className="abilities-cards">
            <div id="1">
              <h3>Разнообразные задачи</h3>
              <p>
                Доступ к широкому спектру математических задач, которые
                используются на собеседованиях в ведущих IT-компаниях
              </p>
            </div>
            <div id="2">
              <h3>Пошаговые решения</h3>
              <p>
                Подробные объяснения и решения для каждой задачи, помогающие
                понять логику и методы решения
              </p>
            </div>
            <div id="3">
              <h3>Практика и тестирование</h3>
              <p>
                Возможность практиковаться и проверять свои знания с помощью
                интерактивных тестов
              </p>
            </div>
            <div id="4">
              <h3>Отслеживание прогресса</h3>
              <p>
                Система отслеживания вашего прогресса и улучшения навыков
                решения задач
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default MainPage;
