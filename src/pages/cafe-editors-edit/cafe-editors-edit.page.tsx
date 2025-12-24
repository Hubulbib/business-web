import { useContext, useEffect, useState } from "react";
import { ColorButton } from "../../components/color-button/color-button.component";
import { InputLabel } from "../../components/input-label/input-label.component";
import styles from "./cafe-editors-edit.module.css";
import { IterationElement } from "../../components/iteration-element/iteration-element.component";
import { observer } from "mobx-react-lite";
import { Context } from "../../context";

export const CafeEditorsEditPage = observer(() => {
  const {
    cafeStore: { activeCafe, cafeEditorList, getCafeEditorList, editEditors },
  } = useContext(Context);

  const [editorId, setEditorId] = useState<string>("");
  const [editors, setEditors] = useState<string[]>([]);

  useEffect(() => {
    if (activeCafe) {
      getCafeEditorList(activeCafe.id);
    }
  }, [activeCafe]);

  useEffect(() => {
    setEditors(
      cafeEditorList
        .filter((el) => el?.user?.tgId)
        .map((el) => String(el.user?.tgId))
    );
  }, [cafeEditorList]);

  return (
    <div className={styles.cafeEditorsEditPage}>
      <h2>Управление авторами</h2>
      <div>
        <InputLabel
          label={"Telegram ID автора"}
          value={editorId}
          setValue={setEditorId}
        />
        <ColorButton
          styleProps={{ height: "min-content" }}
          text={"Добавить автора"}
          onClick={() => {
            if (!editors.includes(editorId))
              setEditors((prev) => [...prev, editorId]);
          }}
        />
      </div>
      <ul>
        {editors.map((el) => (
          <li>
            <IterationElement
              text={el}
              onDelete={() => {
                setEditors((prev) => prev.filter((p) => p !== el));
              }}
            />
          </li>
        ))}
      </ul>
      <ColorButton
        styleProps={{ marginTop: "10px", padding: "20px 10px" }}
        text={"Сохранить изменения"}
        onClick={() => {
          if (activeCafe)
            editEditors(
              activeCafe.id,
              editors.map((el) => ({ userId: el }))
            );
        }}
      />
    </div>
  );
});
