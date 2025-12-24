import styles from "./delete-modal.module.css";

export const DeleteModal = ({
  onClickCancel,
  onClickDelete,
  deleteText = "",
}: {
  onClickCancel: () => void;
  onClickDelete: () => void;
  deleteText?: string;
}) => {
  return (
    <div className={styles.deleteModal}>
      <p>Вы уверены, что хотите удалить {deleteText}?</p>
      <div>
        <button onClick={onClickCancel}>Отменить</button>
        <button onClick={onClickDelete}>Удалить</button>
      </div>
    </div>
  );
};
