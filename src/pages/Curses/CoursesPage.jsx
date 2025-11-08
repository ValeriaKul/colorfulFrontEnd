import Subtitle from "../../ui/Subtitle/Subtitle";
import Title from "../../ui/Title/Title";
import "./_Courses.scss";
import CoursesSwiper from "../../ui/CoursesSwiper/CoursesSwiper.jsx";
import { useTranslation } from "react-i18next";

export default function CoursesPage() {
    const {t} = useTranslation();
  return (
    <section className="section_courses">
        <div className="section_courses__title">
            <Title translationKey={t("title-courses")} highlightClass="title__highlight--yellow" />
            <Subtitle text={t("subtitle-courses")}/>
        </div>
        <div className="courses_slides">
             <CoursesSwiper />
        </div>
    </section>
  );
}
