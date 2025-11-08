import React from "react";
import { useTranslation } from "react-i18next";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "./_CoursesSlider.scss";
import { modulesData } from "../../data/modules";
import { formatCompactNumber } from "../../utilits/numberFormat";
import ProtectedButton from "../ProtectedButton/ProtectedButton";

export default function CoursesSlider() {
  const { t } = useTranslation();

  return (
    <div className="courses-slider">
      <Swiper
        modules={[Navigation, Pagination]}
        slidesPerView="auto"
        slidesOffsetAfter={20}
        slidesOffsetBefore={20}
        navigation={false}
        pagination={{ clickable: true }}
      >
        {modulesData.map((m, idx) => (
          <SwiperSlide key={idx}>
            <div className="course-card">
              <span
                className={`course-card__level level--${t(
                  m.levelKey
                ).toLowerCase()}`}
              >
                {t(m.levelKey)}
              </span>
              <span className="course-card__rating">⭐ {m.rating}</span>
              <h3 className="course-card__title">{t(m.titleKey)}</h3>
              <p className="course-card__desc">{t(m.descriptionKey)}</p>
              <div className="course-card__skills">
                {m.skillsKeys.map((sk, j) => (
                  <span
                    className={`skill-tag skill--${t(
                      m.levelKey
                    ).toLowerCase()}`}
                    key={j}
                  >
                    {t(sk)}
                  </span>
                ))}
              </div>
              <div className="course-card__meta">
                <div className="course-card__meta--centered-icon">
                  <div>⏱</div>
                  <div className="qualidade">
                    {m.hours} {t("hours")}
                  </div>
                </div>
                <div className="course-card__meta--centered-icon">
                  <div className="icon">👥</div>
                  <div className="qualidade">
                    {formatCompactNumber(m.students)}
                  </div>
                </div>
              </div>
              <ProtectedButton
                to={`/courses/${m.id}`}
                className={`course-card__btn btn--${t(
                  m.levelKey
                ).toLowerCase()}`}
              >
                {t(m.buttonKey)}
              </ProtectedButton>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}
