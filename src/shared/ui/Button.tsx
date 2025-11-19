import "../ui/Button/Button.css";

type ButtonProps = {
  text: string;
  onClick?: () => void;
  variant?: "default" | "registration";
  className?: string;
};

export default function Button({
  text,
  onClick,
  variant = "default",
  className = "",
}: ButtonProps) {
  const variantClass = variant === "registration" ? "registration" : "";
  return (
    <button
      className={`button ${variantClass} ${className}`}
      onClick={onClick}
    >
      {text}
    </button>
  );
}
