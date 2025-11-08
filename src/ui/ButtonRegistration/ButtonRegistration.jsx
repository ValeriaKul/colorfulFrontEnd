import "./_ButtonRegistration.scss";
import { useTranslation } from "react-i18next";

export default function ButtonRegistration ({text, action, type}){
    const {t} = useTranslation();
    return (
        <button className={`button-entrance button--${type}`} onClick={action}>
            {t(text)}
        </button>
    )
}