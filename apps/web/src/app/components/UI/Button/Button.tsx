import cn from "classnames";
import styles from "./ButtonStyle.module.scss";

interface ButtonProps {
  text: string;
  size: "small" | "large";
  handleClick?: () => void;
}

export const Button = ({ size, text, handleClick, ...props }: ButtonProps) => {
  const classes = cn(styles.button, {
    [styles.button__large]: size === "large",
  });
  return (
    <button className={classes} onClick={handleClick}>
      {text}
    </button>
  );
};
