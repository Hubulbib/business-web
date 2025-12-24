import { useContext, useEffect, useState } from "react";
import { InputLabel } from "../../components/input-label/input-label.component";
import styles from "./cafe-edit.module.css";
import { TextareaLabel } from "../../components/textarea-label/textarea-label.component";
import { IterationElement } from "../../components/iteration-element/iteration-element.component";
import { ColorButton } from "../../components/color-button/color-button.component";
import { observer } from "mobx-react-lite";
import { Context } from "../../context";
import { AvatarInput } from "../../components/avatar-input/avatar-input.component";
import { useNavigate } from "react-router-dom";

export const CafeEditPage = observer(() => {
  const navigate = useNavigate();
  const {
    cafeStore: { cafe, editCafe, editAvatar, getCafe, activeCafe },
  } = useContext(Context);

  const [avatar, setAvatar] = useState<File | null>(null);
  const [avatarUrl, setAvatarUrl] = useState<string>(cafe?.avatar || "");

  const [name, setName] = useState<string>("");
  const [desc, setDesc] = useState<string>("");
  const [phone, setPhone] = useState<string>("");
  const [phones, setPhones] = useState<string[]>([]);
  const [email, setEmail] = useState<string>("");
  const [address, setAddress] = useState<string>("");
  const [addresses, setAddresses] = useState<string[]>([]);

  useEffect(() => {
    if (!cafe) if (activeCafe) getCafe(activeCafe.id);
  }, [activeCafe, cafe]);

  useEffect(() => {
    if (cafe) {
      setAvatarUrl(cafe.avatar);
      setName(cafe.name);
      setDesc(cafe.description);
      setPhones(cafe.info?.phones || []);
      setEmail(cafe.info?.email || "");
      setAddresses(cafe.address);
    }
  }, [cafe]);

  return (
    <div className={styles.cafeEditPage}>
      <div>
        <AvatarInput
          value={avatar}
          previewUrl={avatarUrl}
          onChange={(file) => setAvatar(file)}
        />
      </div>
      <div>
        <InputLabel value={name} setValue={setName} label={"Название"} />
      </div>
      <div>
        <TextareaLabel value={desc} setValue={setDesc} label={"Описание"} />
      </div>
      <div className={styles.phones}>
        <div>
          <InputLabel
            placeholder="+7 (___) ___-__-__"
            type="tel"
            label="Номер телефона (до 5)"
            value={phone}
            setValue={setPhone}
          />
          <ColorButton
            text="Добавить номер"
            onClick={() => {
              if (!phones.includes(phone) && phones.length < 5)
                setPhones((prev) => [...prev, phone]);
            }}
          />
        </div>
        <ul>
          {phones.map((el) => (
            <li>
              <IterationElement
                key={el}
                text={el}
                onDelete={() => setPhones(phones.filter((p) => p !== el))}
              />
            </li>
          ))}
        </ul>
      </div>
      <div>
        <InputLabel
          type="email"
          label="Email (необязательно)"
          value={email}
          setValue={setEmail}
        />
      </div>
      <div className={styles.phones}>
        <div>
          <InputLabel
            label="Адрес (без города)"
            value={address}
            setValue={setAddress}
          />
          <ColorButton
            text="Добавить адрес"
            onClick={() => {
              if (!addresses.includes(address))
                setAddresses((prev) => [...prev, address]);
            }}
          />
        </div>
        <ul>
          {addresses.map((el) => (
            <li>
              <IterationElement
                key={el}
                text={el}
                onDelete={() => setAddresses(addresses.filter((p) => p !== el))}
              />
            </li>
          ))}
        </ul>
      </div>
      <ColorButton
        text="Сохранить изменения"
        onClick={() => {
          if (cafe) {
            editCafe(cafe.id, {
              name,
              description: desc,
              info: { phones, email: email ? email : null },
              address: addresses,
            });
            if (avatar) editAvatar(cafe.id, avatar);
          }
          navigate("/tools");
        }}
        styleProps={{ marginTop: "10px", padding: "20px 10px" }}
        disabled={
          !(!!name && !!desc && phones.length > 0 && addresses.length > 0)
        }
      />
    </div>
  );
});
