import "./_Title.scss";
import { Trans } from "react-i18next";

export default function Title({ translationKey, highlightClass }) {
  return (
    <div className="title">
      <h2 className="title__text">
        <Trans
          i18nKey={translationKey}
          components={{
            txtstyle: <span className={highlightClass} />
          }}
        />
      </h2>
    </div>
  );
}