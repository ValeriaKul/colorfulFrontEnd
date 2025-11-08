import en from './translation/en.json';
import ru from './translation/ru.json';
import pt from './translation/pt.json';

import { initReactI18next } from 'react-i18next';
import i18n from 'i18next';

const resources = {
    en: {
        translation: en,
    },
    ru: {
        translation: ru,
    },
    pt: {
        translation: pt,
    }
}

i18n
    .use(initReactI18next)
    .init({
        resources,
        lng: JSON.parse(localStorage.getItem('language')),
        fallbackLng: "ru"  
    })

export default i18n;