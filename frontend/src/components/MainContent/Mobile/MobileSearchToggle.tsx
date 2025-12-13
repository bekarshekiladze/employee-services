import { icon } from "../../../utils/assetLoader";

interface MobileSearchToggleProps {
  onClick: () => void;
}
export default function MobileSearchToggle({
  onClick,
}: MobileSearchToggleProps) {
  return (
    <section className="search-panel-toggle">
      <div className="center search-panel-center" onClick={onClick}>
        <img src={icon("search.svg")} alt="magnifier" />
        <span>open search panel</span>
      </div>
    </section>
  );
}
