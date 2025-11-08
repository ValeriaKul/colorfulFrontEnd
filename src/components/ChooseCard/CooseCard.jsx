import "./_ChooseCard.scss";
import { useTranslation } from "react-i18next";
import { IoBookOutline } from "react-icons/io5";
import { PiBracketsAngleBold } from "react-icons/pi";
import { BsPhone } from "react-icons/bs";

export default function ChooseCard({ id, title, text, color }) {
  const { t } = useTranslation();
  let Icon;
  switch (id) {
    case 1:
      Icon = IoBookOutline;
      break;
    case 2:
      Icon = PiBracketsAngleBold;
      break;
    case 3:
      Icon = BsPhone;
      break;
    default:
      Icon = IoBookOutline;
  }
  return (
    <div className="card">
      <div className="card__background" id={color}>
        <Icon className="card__icon" id={color} />
      </div>
      <p id={color} className="card__title">
        {t(title)}
      </p>
      <p className="card__subtitle">{t(text)}</p>
    </div>
  );
}
