import cn from "classnames";

import repositoriesIcon from "@icons/repositories.svg";
import reviewHistoryIcon from "@icons/review-history.svg";
import styles from "./NavigationItemStyle.module.scss";
import Link from "next/link";

interface NavigationItemProps {
  active: boolean;
  type: "repo" | "review";
  handleClick?: () => void;
}

export const NavigationItem = ({
  handleClick,
  active,
  type,
}: NavigationItemProps) => {
  const {
    [type]: { icon, text, href },
  } = {
    repo: {
      text: "Repositories",
      icon: repositoriesIcon,
      href: "/",
    },
    review: {
      text: "Review history",
      icon: reviewHistoryIcon,
      href: "/review-history",
    },
  };

  return (
    <Link
      href={href}
      className={cn(styles.navigationItem, { [styles.active]: active })}
      aria-current={active || undefined}
      onClick={handleClick}
    >
      <span
        className={styles.icon}
        style={{ maskImage: `url("${icon.src}")` }}
        aria-hidden="true"
      />
      <span>{text}</span>
    </Link>
  );
};
