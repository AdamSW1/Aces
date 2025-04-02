import { useTranslation } from "react-i18next";
import '../../styles/footer.css';

/**
 * @component component that renders a Footer with all our names on there
 * 
 * @returns {React.JSX.Element} The rendered Footer
 */
export default function Footer() {
  const { t } = useTranslation();  

  return (
    <footer>
      {t("footer")} 
    </footer>
  );
}