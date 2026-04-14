import { SectionButton } from "../../components/section-button/section-button.component";
import ScheduleImage from "../../assets/schedule.svg";
import ChatImage from "../../assets/chat.svg";
import EditImage from "../../assets/edit.svg";
import PeopleImage from "../../assets/people.svg";
import styles from "./main.module.css";
import { DropdownMenu } from "../../components/dropdown-menu/dropdown-menu.component";
import { useNavigate } from "react-router-dom";
import { useContext, useEffect, useState } from "react";
import { BottomSheet } from "../../components/bottom-sheet/bottom-sheet.component";
import { ChooseCafe } from "../../components/choose-cafe/choose-cafe.component";
import { observer } from "mobx-react-lite";
import { Context } from "../../context";
import { Skeleton } from "../../components/skeleton/skeleton.component";

/**
 * Главная страница бизнес-кабинета.
 *
 * Отображает сводную информацию по выбранному заведению и предоставляет
 * переходы к разделам редактирования.
 */
export const MainPage = observer(() => {
  const navigate = useNavigate();
  const {
    cafeStore: {
      getCafe,
      getCafeStats,
      getCafeOwnerList,
      cafe,
      cafeStats,
      activeCafe,
      cafeOwnerList,
      isCafeLoading,
    },
  } = useContext(Context);

  const [isBottomSheet, setIsBottomSheet] = useState<boolean>(false);

  useEffect(() => {
    // При выборе активного кафе обновляем карточку, статистику и доступные кафе владельца.
    if (activeCafe) {
      getCafe(activeCafe.id);
      getCafeStats(activeCafe.id);
      getCafeOwnerList();
    }
  }, [activeCafe]);

  return (
    <>
      <div className={styles.mainPage}>
        {isCafeLoading ? (
          <Skeleton />
        ) : (
          <>
            <h1>
              KARTATEKA
              <span>business</span>
            </h1>
            <div className={styles.cafeInfo}>
              <div className={styles.title}>
                <img src={cafe?.avatar} />
                <div className={styles.titleInfo}>
                  <h1>{cafe?.name}</h1>
                  <span>⭐ {cafe?.score?.toFixed(2)}</span>
                </div>
                {cafeOwnerList.length > 1 ? (
                  <DropdownMenu
                    text="▼"
                    elements={[
                      {
                        text: "Сменить кофейню",
                        onClick: () => setIsBottomSheet(true),
                      },
                    ]}
                  />
                ) : null}
              </div>
              <div className={styles.info}>
                <h3>Публикации</h3>
                <span>{cafeStats?.posts}</span>
              </div>
              <div className={styles.info}>
                <h3>Акции</h3>
                <span>{cafeStats?.promotions}</span>
              </div>
              <div className={styles.info}>
                <h3>Отзывов</h3>
                <span>{cafeStats?.reviews}</span>
              </div>
              <div className={styles.info}>
                <h3>Авторов</h3>
                <span>{cafeStats?.editors}</span>
              </div>
            </div>
          </>
        )}
        <div className={styles.tools}>
          <h2>Панель управления</h2>

          <section className={styles.editingTools}>
            <ul>
              <li>
                <SectionButton
                  icon={{ image: EditImage }}
                  title="Редактировать информацию"
                  onClick={() => navigate("/cafe/edit")}
                />
              </li>
              <li>
                <SectionButton
                  icon={{ image: ScheduleImage }}
                  title="Редактировать расписание"
                  onClick={() => navigate("/cafe/edit-schedule")}
                />
              </li>
              <li>
                <SectionButton
                  icon={{ image: ChatImage }}
                  title="Редактировать соцсети"
                  onClick={() => navigate("/cafe/edit-socialnetworks")}
                />
              </li>
            </ul>
          </section>
          <SectionButton
            icon={{ image: PeopleImage }}
            title="Управление авторами"
            onClick={() => navigate("/cafe/edit-editors")}
          />
        </div>
      </div>
      <BottomSheet
        isOpen={isBottomSheet}
        onClose={() => setIsBottomSheet(false)}
      >
        <ChooseCafe
          cafe={cafeOwnerList}
          onClose={() => setIsBottomSheet(false)}
        />
      </BottomSheet>
    </>
  );
});
