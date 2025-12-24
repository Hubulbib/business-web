import { useLocation, useNavigate } from "react-router-dom";
import BackButtonImage from "../../assets/arrow-left.svg";
import styles from "./header.module.css";

export const Header = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const getTitle = (): string => {
    if (location.pathname === "/") {
      return "";
    } else if (location.pathname === "/cafe/edit") {
      return "Кафе";
    } else if (location.pathname === "/cafe/edit-schedule") {
      return "Расписание";
    } else if (location.pathname === "/cafe/edit-socialnetworks") {
      return "Социальные сети";
    } else if (location.pathname === "/cafe/edit-editors") {
      return "Авторы";
    } else if (location.pathname.includes("/promotions/")) {
      return "Акция";
    } else if (location.pathname === "/my-reviews") {
      return "Мои отзывы";
    } else if (location.pathname.includes("/posts/")) {
      return "Публикация";
    }
    return "";
  };

  const getBackNavigation = () => {
    return <img src={BackButtonImage} alt={""} onClick={() => navigate(-1)} />;
  };

  if (location.pathname === "/" || location.pathname === "/tools") {
    return <></>;
  }

  return (
    <nav id="nav-header" className={styles.navHeader}>
      {getBackNavigation()}
      <h1>{getTitle()}</h1>
    </nav>
  );
};
