import { useLocation, useNavigate } from "react-router-dom";
import { NavButton } from "../nav-button/nav-button.component";
import ShopImage from "../../assets/shop.svg";
import SettingImage from "../../assets/setting.svg";
import styles from "./nav.module.css";

export const NavBar = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const activeNav = location.pathname === "/tools" ? "tools" : "main";

  return (
    <nav id="nav" className={styles["nav"]} data-active={activeNav}>
      <NavButton
        img={ShopImage}
        alt={"Кофейня"}
        onClick={() => navigate("/")}
        isActive={location.pathname === "/"}
      />
      <NavButton
        img={SettingImage}
        alt={"Инструменты"}
        onClick={() => navigate("/tools")}
        isActive={location.pathname === "/tools"}
      />
    </nav>
  );
};
