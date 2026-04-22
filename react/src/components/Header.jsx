import "./Styles/Header.css";
import AuthButton from "./AuthButton";

function Header() {
  return (
    <header>
      <div id="header">
        <div id="logo">MathInterview</div>
        <nav>
          <a href="/" className="header-item">
            Главная
          </a>
          <a href="/tasks" className="header-item">
            Задания
          </a>
          <a href="/admin" className="header-item">
            Панель Админа
          </a>
        </nav>
        <AuthButton />
      </div>
    </header>
  );
}
export default Header;
