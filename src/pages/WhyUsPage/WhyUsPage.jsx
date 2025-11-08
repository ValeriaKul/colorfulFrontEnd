import ChooseCard from "../../components/ChooseCard/CooseCard";
import Subtitle from "../../ui/Subtitle/Subtitle";
import Title from "../../ui/Title/Title";
import "./_WhyUsPage.scss";
import { useTranslation } from "react-i18next";

export default function WhyUsPage() {
  const { t } = useTranslation();
  const data = [
    {
      id: 1,
      title: "whyChoose-cause1-title",
      text: "whyChoose-cause1-subtitle",
      color: "color--blue",
    },
    {
      id: 2,
      title: "whyChoose-cause2-title",
      text: "whyChoose-cause2-subtitle",
      color: "color--red",
    },
    {
      id: 3,
      title: "whyChoose-cause3-title",
      text: "whyChoose-cause3-subtitle",
      color: "color--yellow",
    },
  ];

  return (
    <section className="section__why-us">
      <div className="why-us__title">
        <Title
          translationKey={t("title-whyChoose")}
          highlightClass="title__highlight"
        />
        <Subtitle text={t("subtitle-whyChoose")} />
      </div>
      <div className="cards__container">
        {data.map(({ id, title, text, color }) => (
          <ChooseCard
            key={id}
            id={id}
            title={title}
            text={text}
            color={color}
          />
        ))}
      </div>
    </section>
  );
}
