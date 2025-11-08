import React from 'react'
import { useTranslation } from "react-i18next";
import "./_Button.scss";

export default function Button ({props}) {
    const { t } = useTranslation();
    const openPage = () => {
    }
    return (
        <button className='button' id={props} onClick={openPage}>
            {t('Get started')}
        </button>
    )
}