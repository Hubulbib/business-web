import { useContext, useEffect, useState } from "react";
import { observer } from "mobx-react-lite";
import { Select } from "../../components/select/select.component";
import { InputLabel } from "../../components/input-label/input-label.component";
import { ColorButton } from "../../components/color-button/color-button.component";
import { IterationElement } from "../../components/iteration-element/iteration-element.component";
import styles from "./cafe-socialnetworks-edit.module.css";
import { Context } from "../../context";
import { SocialNetworkType } from "../../entities/types";
import { Popper } from "../../components/poper/popper.component";
import { INSTAGRAM_BLOCKED_TEXT } from "../../utils/const";

export const CafeSocialNetworksEditPage = observer(() => {
  const {
    cafeStore: {
      activeCafe,
      cafeSocialNetworks,
      getCafeSocialNetworks,
      editSocialNetworks,
    },
  } = useContext(Context);

  const [type, setType] = useState<SocialNetworkType>(
    SocialNetworkType.INSTAGRAM
  );
  const [link, setLink] = useState<string>("");
  const [socialNetworks, setSocialNetworks] = useState<
    { type: SocialNetworkType; link: string }[]
  >([]);

  useEffect(() => {
    if (activeCafe) getCafeSocialNetworks(activeCafe.id);
  }, [activeCafe]);

  useEffect(() => {
    setSocialNetworks(cafeSocialNetworks);
  }, [cafeSocialNetworks]);

  return (
    <div className={styles.cafeSocialNetworksPage}>
      <div>
        <h2>Социальные сети</h2>
        <Popper text={INSTAGRAM_BLOCKED_TEXT} />
      </div>
      <div className={styles.addingContainer}>
        <Select
          setCity={setType}
          isAll={false}
          city={type}
          items={Object.values(SocialNetworkType).map((el) => ({
            key: el,
            value: el,
          }))}
        />

        <div>
          <InputLabel label={"Ссылка"} value={link} setValue={setLink} />
          <ColorButton
            styleProps={{ flex: 0, height: "min-content" }}
            text={"Добавить ссылку"}
            onClick={() => {
              if (!socialNetworks.find((el) => el.type === type)) {
                setSocialNetworks((prev) => [...prev, { link, type }]);
                setLink("");
              }
            }}
          />
        </div>
      </div>
      <ul>
        {socialNetworks.length > 0
          ? socialNetworks.map((el) => (
              <li key={el.link}>
                <IterationElement
                  text={el.type + " | " + el.link}
                  onDelete={() =>
                    setSocialNetworks((prev) =>
                      prev.filter((p) => p.type !== el.type)
                    )
                  }
                />
              </li>
            ))
          : "У вас нет ссылок"}
      </ul>
      <ColorButton
        text={"Сохранить изменения"}
        onClick={() => {
          if (activeCafe) {
            editSocialNetworks(activeCafe.id, socialNetworks);
          }
        }}
        styleProps={{ marginTop: "10px", padding: "20px 10px" }}
      />
    </div>
  );
});
