import { useContext, useEffect, useState } from "react";
import { ColorButton } from "../color-button/color-button.component";
import { InputLabel } from "../input-label/input-label.component";
import styles from "./create-edit-promotion.module.css";
import { observer } from "mobx-react-lite";
import { Context } from "../../context";
import { MediaInput } from "../media-input/media-input.component";
import { TextareaLabel } from "../textarea-label/textarea-label.component";

export const CreateEditPromotion = observer(
  ({
    type,
    promotionId,
    onClose,
  }: {
    type: "create" | "edit";
    promotionId?: number;
    onClose?: () => void;
  }) => {
    const {
      cafeStore: { activeCafe },
      promotionStore: {
        createPromotion,
        editPromotion,
        promotion,
        getPromotion,
      },
    } = useContext(Context);

    const [title, setTitle] = useState<string>("");
    const [description, setDescription] = useState<string>("");
    const [condition, setCondition] = useState<string>("");
    const [dateStart, setDateStart] = useState<string>("");
    const [dateEnd, setDateEnd] = useState<string>("");
    const [media, setMedia] = useState<File | null>(null);
    const [mediaUrl, setMediaUrl] = useState<string>("");

    const onClickMainButton = async () => {
      if (activeCafe) {
        if (type === "create") {
          await createPromotion(
            activeCafe.id,
            {
              title,
              description,
              dateStart: dateStart ? new Date(dateStart) : undefined,
              dateEnd: new Date(dateEnd),
              condition: condition ? condition : null,
            },
            media ? [media] : []
          );
        } else {
          if (promotionId)
            await editPromotion(
              activeCafe.id,
              promotionId,
              {
                title,
                dateEnd: new Date(dateEnd),
                description,
                dateStart: dateStart ? new Date(dateStart) : undefined,
                condition: condition ? condition : null,
              },
              media ? [media] : []
            );
        }
        if (onClose) onClose();
      }
    };

    useEffect(() => {
      if (activeCafe && promotionId) {
        if (type === "edit") {
          getPromotion(activeCafe.id, promotionId);
        }
      }
    }, [activeCafe, promotionId]);

    useEffect(() => {
      if (type === "edit" && promotion) {
        setTitle(promotion.title);
        setDescription(promotion.description);
        setMediaUrl(promotion.media[0]);
        if (promotion?.condition) setCondition(promotion.condition);
        const endDate =
          promotion.dateEnd instanceof Date
            ? promotion.dateEnd
            : new Date(promotion.dateEnd);
        setDateEnd(endDate.toISOString().slice(0, 16));
        if (promotion?.dateStart) {
          const startDate =
            promotion.dateStart instanceof Date
              ? promotion.dateStart
              : new Date(promotion.dateStart);
          setDateStart(startDate.toISOString().slice(0, 16));
        }
      }
    }, [promotion]);

    return (
      <div className={styles.createEditPromotion}>
        <h2>{type === "create" ? "Создание" : "Редактирование"} акции</h2>
        <div>
          <MediaInput
            value={media}
            previewUrl={mediaUrl}
            onChange={(file) => {
              setMedia(file);
              if (!file) setMediaUrl("");
            }}
            label="Медиа"
            canDelete={true}
            popperText={"Превью-картинка. Необязательно"}
          />
          <InputLabel label="Заголовок" value={title} setValue={setTitle} />
          <TextareaLabel
            label="Описание"
            value={description}
            setValue={setDescription}
          />
          <InputLabel
            label="Условия"
            value={condition}
            setValue={setCondition}
            popperText={"Необязательно"}
          />
          <InputLabel
            label="Дата начала"
            value={dateStart}
            setValue={setDateStart}
            type="datetime-local"
            popperText={"Необязательно"}
          />
          <InputLabel
            label="Дата окончания"
            value={dateEnd}
            setValue={setDateEnd}
            type="datetime-local"
          />
        </div>
        <ColorButton
          text="Сохранить"
          onClick={onClickMainButton}
          disabled={
            !!!(
              ((media && !mediaUrl) ||
                (!media && mediaUrl) ||
                (!media && !mediaUrl)) &&
              title &&
              description &&
              dateEnd
            )
          }
        />
      </div>
    );
  }
);
