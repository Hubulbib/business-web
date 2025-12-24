import { observer } from "mobx-react-lite";
import type { Cafe } from "../../entities/types";
import styles from "./choose-cafe.module.css";
import { useContext } from "react";
import { Context } from "../../context";

export const ChooseCafe = observer(
  ({ cafe, onClose }: { cafe: Cafe[]; onClose?: () => void }) => {
    const {
      cafeStore: { setActiveCafe },
    } = useContext(Context);

    return (
      <div className={styles.chooseCafe}>
        <h1>Ваши кафе</h1>
        {cafe.map((el) => (
          <div
            className={styles.cafe}
            key={el.id}
            onClick={() => {
              setActiveCafe(el.id);
              if (onClose) onClose();
            }}
          >
            <img src={el.avatar} />
            <div>
              <h2>{el.name}</h2>
              <h5>{el?.city?.name}</h5>
            </div>
          </div>
        ))}
      </div>
    );
  }
);
