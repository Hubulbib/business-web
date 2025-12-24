import { Icon } from "../icon/icon.component";
import DeleteIcon from "../../assets/delete.svg";
import styles from "./iteration-element.module.css";

export const IterationElement = ({
  text,
  onDelete,
}: {
  text: string;
  placeholder?: string;
  isEditing?: boolean;
  onDelete: (prev?: any) => void;
}) => {
  return (
    <div className={styles.iterationElement}>
      <p className={styles.input}>{text}</p>
      <div className={styles.buttonsContainer}>
        <button className={styles.iconButton} onClick={onDelete}>
          <Icon
            image={DeleteIcon}
            alt="Удалить"
            styleList={{
              height: "40px",
              width: "40px",
              backgroundColor: "rgb(var(--danger-color))",
            }}
          />
        </button>
      </div>
    </div>
  );
};
