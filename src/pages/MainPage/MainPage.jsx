import { useTranslation } from "react-i18next";
import Button from "../../ui/Button/Button";
import "./_MainPage.scss";
import Typewriter from "../../components/Typewriter/Typewriter";
import Cube from "../../ui/Cube/Cube";
import Ball from "../../ui/Ball/Ball";
import { BsStars } from "react-icons/bs";
import MainInfo from "../../ui/MainInfo/MainInfo";

export default function MainPage() {
  const { t } = useTranslation();
  return (
    <section className="section-pre">
      <div className="section-pre__container">
        <div className="intro">
          <BsStars className="stars" />
          <span className="stars__text">Interactive Learning Platform</span>
        </div>
        <Cube props="left" />
        <Cube props="right" />
        <Ball />
        <div className="section-pre__text">
          <p className="section-pre__title">
            {t("learn")}
            <span className="red"> Front‑End</span>
            <span className="blue"> Development!</span>
          </p>
          <Typewriter text={t("greeting")} className="greet" />
        </div>
        <div className="additional-info">
          <MainInfo color="blue" text={t("info-1")} />
          <MainInfo color="red" text={t("info-2")} />
          <MainInfo color="yellow" text={t("info-3")} />
        </div>
        <Button props={"big"} />
      </div>
    </section>
  );
}
