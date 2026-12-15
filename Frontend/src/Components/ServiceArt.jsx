import {
  FiShoppingBag,
  FiSun,
  FiActivity,
  FiLayers,
  FiSmartphone,
  FiCheck,
  FiPenTool,
} from "react-icons/fi";
import device from "../assets/wander.webp";
import store from "../assets/shop.webp";
import app from "../assets/studio-stack.webp";

export default function ServiceArt({ type }) {
  const palette = {
    Web: ["lavender", FiSun, device],
    "E-commerce": ["mint", FiShoppingBag, store],
    Design: ["peach", FiPenTool, null],
    Mobile: ["sky", FiSmartphone, device],
    Support: ["lavender", FiActivity, null],
    Other: ["mint", FiLayers, app],
  };
  const [tone, Icon, image] = palette[type];
  return (
    <div className={"service-art " + tone} aria-hidden="true">
      <div className="art-grid" />
      <div className="mini-app">
        <div className="chrome">
          <i />
          <i />
          <i />
          <b />
        </div>
        {image ? (
          <img src={image} loading="lazy" alt="" width="1402" height="1122" />
        ) : type === "Design" ? (
          <div className="swatches">
            <b>Aa</b>
            <div>
              <i />
              <i />
              <i />
              <i />
            </div>
          </div>
        ) : (
          <div className="mini-chart">
            <FiCheck />{" "}
            <svg viewBox="0 0 200 55">
              <path
                d="M0 50Q20 43 30 39L51 43L85 19L100 31L142 13L158 23L198 3"
                stroke="#786BFF"
                fill="none"
                strokeWidth="4"
              />
            </svg>
          </div>
        )}
      </div>
      <span>
        <Icon />
      </span>
    </div>
  );
}
