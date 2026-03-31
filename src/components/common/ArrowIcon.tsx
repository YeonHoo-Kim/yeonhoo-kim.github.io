import ArrowUpSvg from "@/assets/icons/arrow-up.svg";

interface ArrowIconProps {
  direction?: "up" | "down" | "left" | "right";
  size?: number;
  className?: string;
}

const rotationMap = {
  up: 0,
  right: 90,
  down: 180,
  left: 270,
};

export default function ArrowIcon({
  direction = "up",
  size = 16,
  className = "",
}: ArrowIconProps) {
  return (
    <ArrowUpSvg
      width={size}
      height={size}
      className={className}
      style={{ transform: `rotate(${rotationMap[direction]}deg)` }}
    />
  );
}
