import Svg, { Circle, Path } from "react-native-svg";

const paths = {
  arrowDown: "M12 5v14m-7-7 7 7 7-7",
  arrowUp: "M12 19V5m-7 7 7-7 7 7",
  chevronLeft: "m15 18-6-6 6-6",
  bell: "M21 17.5H3c0-2 3-3 3-9a6 6 0 0 1 12 0c0 6 3 7 3 9ZM10 21.5h4",
  bellUnread: "M15 3.3a6 6 0 0 0-9 5.2c0 6-3 7-3 9h18c0-2-3-3-3-8M10 21.5h4",
  check: "m4 12 5 5 11-11",
  chevronDown: "m6 9 6 6 6-6",
  chevronRight: "m9 18 6-6-6-6",
  chevronUp: "m6 15 6-6 6 6",
  close: "m6 6 12 12M18 6 6 18",
  edit: "m14 6 4 4M4 20l1-5L16 4l4 4L9 19l-5 1Z",
  filter: "M4 7h16M7 12h10m-7 5h4",
  heart: "M20.8 4.9a5.5 5.5 0 0 0-7.8 0L12 6l-1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.3a5.5 5.5 0 0 0 0-7.8Z",
  plus: "M12 5v14M5 12h14",
  search: "m16.5 16.5 5 5M19.5 11a8 8 0 1 1-16 0 8 8 0 0 1 16 0Z",
  trash: "M3 6h18M8 6V4h8v2M5 6l1 15h12l1-15M10 10v7m4-7v7",
} as const;

type IconName = Exclude<keyof typeof paths, "bellUnread"> | "more";

type IconProps = {
  name: IconName;
  size?: number;
  color?: string;
} & (
  | { name: "bell"; unread?: boolean; selected?: never }
  | { name: "heart"; selected?: boolean; unread?: never }
  | {
      name: Exclude<IconName, "bell" | "heart">;
      unread?: never;
      selected?: never;
    }
);

export function Icon({
  name,
  size = 24,
  color,
  unread = false,
  selected = false,
}: IconProps) {
  const stroke = color ?? (selected ? "#EA332D" : "#39782C");

  return (
    <Svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden
    >
      {name === "more" ? (
        <>
          <Circle cx={5} cy={12} r={1.875} fill={stroke} />
          <Circle cx={12} cy={12} r={1.875} fill={stroke} />
          <Circle cx={19} cy={12} r={1.875} fill={stroke} />
        </>
      ) : (
        <Path
          d={paths[unread ? "bellUnread" : name]}
          fill={selected ? stroke : "none"}
          stroke={stroke}
          strokeWidth={1.75}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      )}
      {unread && <Circle cx={19.5} cy={5} r={2.75} fill="#94C443" />}
    </Svg>
  );
}
