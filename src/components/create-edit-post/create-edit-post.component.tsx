import { useContext, useEffect, useState } from "react";
import { InputLabel } from "../input-label/input-label.component";
import styles from "./create-edit-post.module.css";
import { ColorButton } from "../color-button/color-button.component";
import { observer } from "mobx-react-lite";
import { Context } from "../../context";
import { MediaInput } from "../media-input/media-input.component";
import { TextareaLabel } from "../textarea-label/textarea-label.component";

/**
 * Универсальный компонент формы создания/редактирования поста заведения.
 *
 * В режиме "edit" предварительно запрашивает пост, заполняет форму и позволяет
 * сохранить изменения. В режиме "create" отправляет новый пост.
 */
export const CreateEditPost = observer(
  ({
    type,
    postId,
    onClose,
  }: {
    type: "create" | "edit";
    postId?: number;
    onClose?: () => void;
  }) => {
    const {
      cafeStore: { activeCafe },
      postStore: { createPost, editPost, getPost, post },
    } = useContext(Context);

    const [title, setTitle] = useState<string>("");
    const [description, setDescription] = useState<string>("");
    const [media, setMedia] = useState<File | null>(null);
    const [mediaUrl, setMediaUrl] = useState<string>("");

    // При редактировании загружаем исходные данные поста по id.
    useEffect(() => {
      if (activeCafe && postId) {
        if (type === "edit") {
          getPost(activeCafe.id, postId);
        }
      }
    }, [activeCafe, postId]);

    // После загрузки поста синхронизируем локальное состояние формы.
    useEffect(() => {
      if (type === "edit" && post) {
        setTitle(post.title);
        setDescription(post.text);
        setMediaUrl(post.media[0]);
      }
    }, [post]);

    /**
     * Выполняет сохранение формы:
     * - создание нового поста;
     * - либо обновление существующего.
     */
    const onClickMainButton = async () => {
      if (activeCafe) {
        if (type === "create") {
          await createPost(
            activeCafe.id,
            { title, text: description },
            media ? [media] : []
          );
        } else {
          if (postId)
            await editPost(
              activeCafe.id,
              postId,
              { title, text: description },
              media ? [media] : []
            );
        }
      }
      if (onClose) onClose();
    };

    return (
      <div className={styles.createEditPost}>
        <h2>{type === "create" ? "Создание" : "Редактирование"} поста</h2>
        <div>
          <InputLabel label="Заголовок" value={title} setValue={setTitle} />
          <TextareaLabel
            label="Описание"
            value={description}
            setValue={setDescription}
          />
          <MediaInput
            value={media}
            previewUrl={mediaUrl}
            onChange={(file) => {
              setMedia(file);
            }}
            label="Медиа"
            popperText={"Превью-картинка"}
          />
        </div>
        <ColorButton
          text="Сохранить"
          onClick={onClickMainButton}
          disabled={
            // Кнопка активна только при заполненных title/description и валидной конфигурации медиа.
            !!!(
              title &&
              description &&
              ((media && !mediaUrl) ||
                (!media && mediaUrl) ||
                (media && mediaUrl))
            )
          }
        />
      </div>
    );
  }
);
