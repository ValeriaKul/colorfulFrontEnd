import './_Subtitle.scss';
import { useTranslation } from 'react-i18next';

export default function Subtitle ({text}) {
    const { t } = useTranslation();
return (
    <p className="subtitle">
        {t(text)}
    </p>
)
}