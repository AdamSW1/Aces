import { useTranslation } from "react-i18next";
import '../../styles/footer.css';

export default function Footer() {
  const { t } = useTranslation();  

  return (
    <footer>
      {t("footer")} 
    </footer>
  );
}