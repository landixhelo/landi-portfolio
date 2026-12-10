import { Link } from "react-router-dom";
import { SITE } from "../lib/site";

type Props = {
  light?: boolean;
};

export function Logo({ light = false }: Props) {
  return (
    <Link
      className={`logo ${light ? "logo-light" : ""}`}
      to="/"
      aria-label={`${SITE.name} home`}
    >
      <img src="/img/logo-new.svg" alt="" width="36" height="36" />
    </Link>
  );
}
