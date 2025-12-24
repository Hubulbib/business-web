import { useContext, useEffect, useState } from "react";
import styles from "./cafe-schedule-edit.module.css";
import { InputLabel } from "../../components/input-label/input-label.component";
import { ColorButton } from "../../components/color-button/color-button.component";
import { TextareaLabel } from "../../components/textarea-label/textarea-label.component";
import { observer } from "mobx-react-lite";
import { Context } from "../../context";

export const CafeScheduleEditPage = observer(() => {
  const {
    cafeStore: { activeCafe, cafeSchedule, getCafeSchedule, editSchedule },
  } = useContext(Context);

  const [isSame, setIsSame] = useState<boolean>(false);
  const [isAroundClock, setIsAroundCLock] = useState<boolean>(false);
  const [note, setNote] = useState<string>("");
  const [monday, setMonday] = useState<string>("");
  const [tuesday, setTuesday] = useState<string>("");
  const [wednesday, setWednesday] = useState<string>("");
  const [thursday, setThursday] = useState<string>("");
  const [friday, setFriday] = useState<string>("");
  const [saturaday, setSaturday] = useState<string>("");
  const [sunday, setSunday] = useState<string>("");

  useEffect(() => {
    setTuesday(monday);
    setWednesday(monday);
    setThursday(monday);
    setFriday(monday);
    setSaturday(monday);
    setSunday(monday);
  }, [isSame]);

  useEffect(() => {
    if (isSame) {
      setTuesday(monday);
      setWednesday(monday);
      setThursday(monday);
      setFriday(monday);
      setSaturday(monday);
      setSunday(monday);
    }
  }, [monday]);

  useEffect(() => {
    if (isAroundClock) {
      setMonday("00:00 - 00:00");
      setTuesday("00:00 - 00:00");
      setWednesday("00:00 - 00:00");
      setThursday("00:00 - 00:00");
      setFriday("00:00 - 00:00");
      setSaturday("00:00 - 00:00");
      setSunday("00:00 - 00:00");
    }
  }, [isAroundClock]);

  useEffect(() => {
    if (activeCafe) getCafeSchedule(activeCafe.id);
  }, [activeCafe]);

  useEffect(() => {
    setMonday(cafeSchedule?.scheduleMonday || "");
    setTuesday(cafeSchedule?.scheduleTuesday || "");
    setWednesday(cafeSchedule?.scheduleWednesday || "");
    setThursday(cafeSchedule?.scheduleThursday || "");
    setFriday(cafeSchedule?.scheduleFriday || "");
    setSaturday(cafeSchedule?.scheduleSaturday || "");
    setSunday(cafeSchedule?.scheduleSunday || "");
    setNote(cafeSchedule?.scheduleNotes || "");
  }, [cafeSchedule]);

  return (
    <div className={styles.cafeSchedulePage}>
      <h2>Расписание работы</h2>
      <div>
        <input
          type="checkbox"
          checked={isSame}
          onChange={(e) => setIsSame(e.target.checked)}
          disabled={isAroundClock}
        />
        <label>Одинаковое раписание</label>
      </div>
      <div>
        <input
          type="checkbox"
          checked={isAroundClock}
          onChange={(e) => setIsAroundCLock(e.target.checked)}
          disabled={isSame}
        />
        <label>Круглосуточно</label>
      </div>
      <div>
        <TextareaLabel
          label="Дополнительная информация (необязательно)"
          value={note}
          setValue={setNote}
        />
      </div>
      <ul>
        <li>
          <InputLabel
            disabled={isAroundClock}
            label="Понедельник"
            value={monday}
            setValue={setMonday}
          />
        </li>
        <li>
          <InputLabel
            disabled={isSame || isAroundClock}
            label="Вторник"
            value={tuesday}
            setValue={setTuesday}
          />
        </li>
        <li>
          <InputLabel
            disabled={isSame || isAroundClock}
            label="Среда"
            value={wednesday}
            setValue={setWednesday}
          />
        </li>
        <li>
          <InputLabel
            disabled={isSame || isAroundClock}
            label="Четверг"
            value={thursday}
            setValue={setThursday}
          />
        </li>
        <li>
          <InputLabel
            disabled={isSame || isAroundClock}
            label="Пятница"
            value={friday}
            setValue={setFriday}
          />
        </li>
        <li>
          <InputLabel
            disabled={isSame || isAroundClock}
            label="Суббота"
            value={saturaday}
            setValue={setSaturday}
          />
        </li>
        <li>
          <InputLabel
            disabled={isSame || isAroundClock}
            label="Воскресенье"
            value={sunday}
            setValue={setSunday}
          />
        </li>
      </ul>
      <ColorButton
        styleProps={{ padding: "20px 10px" }}
        text="Сохранить изменения"
        onClick={() => {
          if (activeCafe)
            editSchedule(activeCafe?.id, {
              scheduleMonday: monday ? monday : null,
              scheduleTuesday: tuesday ? tuesday : null,
              scheduleWednesday: wednesday ? wednesday : null,
              scheduleThursday: thursday ? thursday : null,
              scheduleFriday: friday ? friday : null,
              scheduleSaturday: saturaday ? saturaday : null,
              scheduleSunday: sunday ? sunday : null,
              scheduleNotes: note ? note : null,
            });
        }}
      />
    </div>
  );
});
