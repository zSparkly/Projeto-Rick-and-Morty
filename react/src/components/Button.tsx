type Variant = "sucesso" | "error" | "neutro";

type ButtonProps = {
  buttonLabel: string;
  handleClick: () => void;
  variant?: Variant;
};

function buttonColor(variant: Variant) {
  if (variant === "error") {
    return "bg-red-700";
  }

  if (variant === "sucesso") {
    return "bg-green-700";
  }

  return "bg-blue-700";
}

export function Button({
  buttonLabel,
  handleClick,
  variant = "neutro",
}: ButtonProps) {
  return (
    <button
      onClick={handleClick}
      className={`${buttonColor(variant)} p-3 text-white`}
    >
      {buttonLabel}
    </button>
  );
}
