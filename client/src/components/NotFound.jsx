import { useTranslation } from "react-i18next";
import "../i18n";


/**
 * NotFound component that displays a message when a requested page is not found
 * Uses i18n for localization
 *
 * @component
 * @returns {React.JSX.Element} The rendered NotFound component
 */
export default function NotFound() {
  const { t } = useTranslation();

  return (
    <div>
      <h1>{t("notFound.title")}</h1>
      <p>{t("notFound.message")}</p>
    </div>
  );
}