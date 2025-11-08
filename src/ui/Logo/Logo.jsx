import "./Logo.scss";
import { LuPalette } from "react-icons/lu";
import { PiBracketsAngleBold } from "react-icons/pi";

export default function Logo() {
  return (
    <div className="logo">
      <div className="logo__img">
        <LuPalette className="palette-icon" />
        <PiBracketsAngleBold className="brackets" />
      </div>
      <p>Colorful FrontEnd</p>
    </div>
  );
}
