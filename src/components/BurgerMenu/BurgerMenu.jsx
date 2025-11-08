import ButtonRegistration from "../../ui/ButtonRegistration/ButtonRegistration";
import Cross from "../../ui/Cross/Cross";
import Logo from "../../ui/Logo/Logo";
import "./_BurgerMenu.scss";
import { useTranslation } from "react-i18next";
import { IoBookOutline } from "react-icons/io5";
import { PiBracketsAngleBold } from "react-icons/pi";
import { BsPhone } from "react-icons/bs";
import BurgerLink from "../../ui/BurgerLink/BurgerLink";
import { useModal } from "../../ui/ModalContext/ModalContext";

export default function BurgerMenu() {
  const { t } = useTranslation();
  const actionSignIn = () => {};
  const createAccount = () => {};
  const { modals, closeModal } = useModal();
  if (!modals.burger) return null;
  return (
    <div className={`burger-menu__container ${modals.burger ? "active" : ""}`}>
      <div
        className={`layout ${modals.burger ? "active" : ""}`}
        onClick={() => closeModal("burger")}
      />
      <div className={`burger-menu__slide ${modals.burger ? "active" : ""}`}>
        <div className="burger-menu__logo-container">
          <Logo />
          <button
            className="burger-menu__logo--cross"
            onClick={() => closeModal("burger")}
          >
            <Cross />
          </button>
        </div>
        <div className="burger-menu__entrance">
          <ButtonRegistration
            text={t("burger-btn-signin")}
            action={actionSignIn}
            type={"sign-in"}
          />
          <ButtonRegistration
            text={t("burger-btn-registr")}
            action={createAccount}
            type={"registr"}
          />
        </div>
        <div className="burger-menu__menu">
          <button className="menu-link">
            <BurgerLink icon={IoBookOutline} text={t("Courses")} color="blue" />
          </button>
          <button className="menu-link">
            <BurgerLink
              icon={PiBracketsAngleBold}
              text={t("info-2")}
              color="red"
            />
          </button>
          <button className="menu-link">
            <BurgerLink icon={BsPhone} text={t("Reviews")} color="yellow" />
          </button>
        </div>
      </div>
    </div>
  );
}
