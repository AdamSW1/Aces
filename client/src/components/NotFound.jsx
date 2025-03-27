import { useTranslation } from "react-i18next";
import "../i18n"; // Import your i18n configuration

export default function NotFound() {
  const { t } = useTranslation();

  return (
    <div>
      <h1>{t("notFound.title")}</h1>
      <p>{t("notFound.message")}</p>
    </div>
  );
}