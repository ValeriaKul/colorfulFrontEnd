import "./_LiveEditorPage.scss";
import { useTranslation } from "react-i18next";
import Title from "../../ui/Title/Title";
import Subtitle from "../../ui/Subtitle/Subtitle";
import LiveEditor from "../../ui/LiveEditor/LiveEditor";

export default function LiveEditorPage() {
  const { t } = useTranslation();
  return (
    <section className="liveeditor__container">
      <div className="liveeditor__title">
        <Title
          translationKey={t("title-liveeditor")}
          highlightClass="title__highlight--blue"
        />
        <Subtitle text={t("subtitle-liveeditor")} />
      </div>
      <div className="liveeditor">
        <LiveEditor/>
      </div>
    </section>
  );
}
