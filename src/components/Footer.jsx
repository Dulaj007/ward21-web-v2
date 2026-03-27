import { Link } from "react-router-dom";
import { useText } from "../lib/useText";
import Social from "./Social";

export default function Footer() {
  const { t, to } = useText();
  const link = "text-bone/75 underline-offset-4 hover:text-bone hover:underline";
  return (
    <footer className="border-t border-bone/15 px-5 py-10 sm:px-10">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-x-10 gap-y-6">
        <Link to={to("/report_bugs")} className={link}>
          {t.footer.report}
        </Link>
        <Link to={to("/dmca")} className={link}>
          {t.footer.dmca}
        </Link>
        <Link to={to("/terms")} className={link}>
          {t.footer.terms}
        </Link>
        <Social className="sm:ml-auto" />
        <p className="w-full text-bone/60">© 2025 WARD 21. {t.footer.rights}</p>
      </div>
    </footer>
  );
}
