interface BackdropProps {
  isVisible: boolean;
  onClick: () => void;
}

export default function BackdropComponent({
  isVisible,
  onClick,
}: BackdropProps) {
  return (
    <div
      className={`backdrop ${isVisible ? "open" : ""}`}
      onClick={onClick}
    ></div>
  );
}
