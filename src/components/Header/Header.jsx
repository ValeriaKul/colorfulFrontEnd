
import { useTranslation } from "react-i18next";
import Button from "../../ui/Button/Button";
import "./_Header.scss";
import Logo from "../../ui/Logo/Logo";
import Burger from "../../ui/Burger/Burger";
import { useModal } from "../../ui/ModalContext/ModalContext";
import ProtectedNavLink from "../../ui/ProtectedNavLink/ProtectedNavLink";

export default function Header() {
  const { t } = useTranslation();
  const { openModal } = useModal();

  const links = [
    { id: 1, label: t("Main"), to: "/" },
    { id: 2, label: t("Courses"), to: "/courses" },
    { id: 3, label: t("Live Editor"), to: "/live_editor" },
    { id: 4, label: t("About Us"), to: "/about_us" },
  ];

  const isActive = ({ isActive }) =>
    [isActive ? "active" : "", "link"].join(" ");

  return (
    <header className="header">
      <Logo />
      <div className="navigation">
        <nav className="header__nav">
          {links.map(({ id, label, to }) => (
            <ProtectedNavLink key={id} to={to} className={isActive}>
              {label}
            </ProtectedNavLink>
          ))}
        </nav>
        <Button />
      </div>
      <button className="burger-menu__logo" onClick={() => openModal("burger")}>
        <Burger />
      </button>
    </header>
  );
}
