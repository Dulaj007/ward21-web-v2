import ReportForm from "../components/ReportForm";
import { useText } from "../lib/useText";

export default function Report() {
  const { t } = useText();
  return (
    <div className="mx-auto max-w-2xl px-5 pt-32 pb-24 sm:px-10 sm:pt-40">
      <h1 className="heading">{t.report.title}</h1>
      <p className="mt-6 mb-10 text-lg sm:text-xl">{t.report.text}</p>
      <ReportForm path="bugReports" description={t.report.description} button={t.report.send} />
    </div>
  );
}
