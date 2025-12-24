import { useRef } from "react";
import styles from "./avatar-input.module.css";

export const AvatarInput = ({
  value,
  previewUrl,
  onChange,
  label = "Аватар",
}: {
  value: File | null;
  previewUrl?: string; // текущее превью из БД
  onChange: (f: File) => void;
  label?: string;
}) => {
  const inputRef = useRef<HTMLInputElement>(null);
  const url = value ? URL.createObjectURL(value) : previewUrl || "";

  return (
    <div className={styles.avatarInput}>
      <label>{label}</label>
      {url && (
        <div className={styles.imageContainer}>
          <img
            src={url}
            alt={label}
            className={styles.avatarImage}
            onClick={() => inputRef.current?.click()}
          />
          <input
            ref={inputRef}
            type="file"
            accept="image/*"
            className={styles.hiddenInput}
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) onChange(file);
            }}
          />
        </div>
      )}
      {!url && (
        <>
          <input
            ref={inputRef}
            type="file"
            accept="image/*"
            className={styles.hiddenInput}
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) onChange(file);
            }}
          />
          <button
            type="button"
            className={styles.button}
            onClick={() => inputRef.current?.click()}
          >
            Выбрать изображение
          </button>
        </>
      )}
    </div>
  );
};
