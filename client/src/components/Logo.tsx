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
      <span className="logo-word" aria-hidden="true">
        dev<b>by</b>land
      </span>
    </Link>
  );
}
