import { useContext, useEffect, useState } from "react";
import { HashRouter, Routes, Route, Navigate } from "react-router-dom";
import { observer } from "mobx-react-lite";
import { Context } from "./context";
import { ThemeContext } from "./context/theme.context";
import { getTheme, type Themes, ThemeStorageKey } from "./utils/theme";
import { MainPage } from "./pages/main/main.page";
import { CafeEditPage } from "./pages/cafe-edit/cafe-edit.page";
import { CafeScheduleEditPage } from "./pages/cafe-schedule-edit/cafe-schedule-edit.page";
import { CafeSocialNetworksEditPage } from "./pages/cafe-socialnetworks-edit/cafe-socialnetworks-edit.page";
import { CafeEditorsEditPage } from "./pages/cafe-editors-edit/cafe-editors-edit.page";
import { NavBar } from "./components/nav/nav.component";
import { Header } from "./components/header/header.component";
import { CafePage } from "./pages/cafe/cafe.page";
import { PromotionPage } from "./pages/promotion/promotion.page";
import { PostPage } from "./pages/post/post.page";

function App() {
  const {
    cafeStore: { getCafeOwnerList, cafeOwnerList, setActiveCafe },
  } = useContext(Context);

  const [theme, setTheme] = useState<Themes>(getTheme);

  useEffect(() => {
    localStorage.setItem(ThemeStorageKey, theme);
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  useEffect(() => {
    const req = async () => {
      await getCafeOwnerList();
      await setActiveCafe();
    };
    req();
  }, []);

  if (cafeOwnerList.length === 0) {
    return (
      <h1 style={{ textAlign: "center", padding: "10px", fontSize: "24px" }}>
        У вас нет кофеен 🫠
        <br />
        <span style={{ fontSize: "16px", fontWeight: "500" }}>
          Подайте заявку в основном приложении KARTATEKA
        </span>
      </h1>
    );
  }

  return (
    <HashRouter>
      <ThemeContext.Provider value={{ themeSetting: { theme, setTheme } }}>
        <div className="app" id="app">
          <Header />
          <main className="main-content">
            <Routes>
              <Route path="/" element={<CafePage />} />
              <Route path="/tools" element={<MainPage />} />
              <Route path="/cafe/edit" element={<CafeEditPage />} />
              <Route
                path="/cafe/edit-schedule"
                element={<CafeScheduleEditPage />}
              />
              <Route
                path="/cafe/edit-socialnetworks"
                element={<CafeSocialNetworksEditPage />}
              />
              <Route
                path="/cafe/edit-editors"
                element={<CafeEditorsEditPage />}
              />
              <Route path="/promotions/:id" element={<PromotionPage />} />
              <Route path="/posts/:id" element={<PostPage />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </main>
        </div>
        <NavBar />
      </ThemeContext.Provider>
    </HashRouter>
  );
}

export default observer(App);
