import type { CSSProperties } from "react";
import styles from "./icon.module.css";

export interface IIconProps {
  image: string;
  alt?: string;
  styleList?: CSSProperties;
}

export const Icon = ({ image, alt = "Иконка", styleList }: IIconProps) => {
  return (
    <div style={{ ...styleList }} className={styles.icon}>
      <img src={image} alt={alt} />
    </div>
  );
};
