import { useState, type ReactNode } from "react";
import { Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import Svg, { Circle, Path } from "react-native-svg";

const muted = "#78827A";
const ink = "#19211C";
const track = "#F0F0F0";
const green = "#94C443";

export const nutrientColors = {
  carbohydrate: "#E5B34F",
  protein: "#6495D9",
  fat: "#E8955B",
  calcium: "#9B8AD4",
  sodium: "#8D9DB5",
  fiber: "#69B69A",
  cholesterol: "#B59A76",
  saturatedFat: "#C87959",
  transFat: "#9E6B8E",
  sugar: "#D98BA6",
} as const;

const calorieColors = [
  green,
  "#E8BA43",
  "#F89A3B",
  "#FA7746",
  "#F43F40",
] as const;
type CalorieLevel = 0 | 1 | 2 | 3 | 4;
export type BasisMode = "total" | "custom";

function fillPercent(percent: number) {
  return Number.isFinite(percent) ? Math.max(0, Math.min(100, percent)) : 0;
}

type BasisSelectorProps = {
  mode: BasisMode;
  total: number;
  custom: string;
  unit: string;
  onModeChange: (mode: BasisMode) => void;
  onCustomChange: (value: string) => void;
};

const basisOptions = [
  { value: "total", label: "총 내용량" },
  { value: "custom", label: "직접 설정" },
] as const;

export function BasisSelector({
  mode,
  total,
  custom,
  unit,
  onModeChange,
  onCustomChange,
}: BasisSelectorProps) {
  return (
    <View style={styles.basisGroup}>
      <View style={styles.basis}>
        <View style={styles.segment}>
          {basisOptions.map(({ value, label }) => (
            <Pressable
              key={value}
              accessibilityRole="button"
              accessibilityState={{ selected: mode === value }}
              onPress={() => onModeChange(value)}
              style={[styles.option, mode === value && styles.active]}
            >
              <Text style={styles.ink}>{label}</Text>
            </Pressable>
          ))}
        </View>
        <View style={styles.amount}>
          {mode === "custom" ? (
            <TextInput
              accessibilityLabel="직접 설정 기준량"
              inputMode="decimal"
              value={custom}
              onChangeText={onCustomChange}
              style={[styles.amountText, styles.amountInput]}
            />
          ) : (
            <Text style={styles.amountText}>{total}</Text>
          )}
          <Text style={styles.caption}>{unit}</Text>
          <Svg width={16} height={16} viewBox="0 0 24 24" aria-hidden>
            <Path
              d={
                mode === "custom"
                  ? "m4 20 1-5L17 3l4 4L9 19l-5 1Zm10-14 4 4"
                  : "M8 11V8a4 4 0 0 1 8 0v3M5 11h14v10H5z"
              }
              fill="none"
              stroke={muted}
              strokeWidth={1.5}
              strokeLinejoin="round"
            />
          </Svg>
        </View>
      </View>
      <Text style={styles.caption}>
        설정한 용량을 기준으로 영양정보를 계산합니다.
      </Text>
    </View>
  );
}

export function CalorieIndicator({
  level,
  size = 36,
}: {
  level: CalorieLevel;
  size?: number;
}) {
  return (
    <Svg width={size} height={size} viewBox="0 0 44 52" aria-hidden>
      <Path
        fill={calorieColors[level]}
        fillRule="evenodd"
        d="M22 1c4 12 20 17 20 31a20 20 0 1 1-40 0c0-8 4-15 12-21-2 10 3 10 5 6 3-5 3-10 3-16Zm1 25c-1 6-9 9-9 15a8 8 0 0 0 16 0c0-5-3-9-7-15Z"
      />
    </Svg>
  );
}

export function CalorieSummary({
  kcal,
  percent,
  level,
}: {
  kcal: number;
  percent: number;
  level: CalorieLevel;
}) {
  return (
    <View style={styles.summary}>
      <Text style={styles.calories}>
        {kcal} <Text style={styles.unit}>kcal</Text>
      </Text>
      <View
        style={styles.metric}
        accessibilityLabel={`1일 기준 열량 대비 ${percent}%`}
      >
        <CalorieIndicator level={level} />
        <View>
          <Text style={[styles.unit, { color: calorieColors[level] }]}>
            {percent}%
          </Text>
          <Text style={styles.caption}>1일 기준 열량 대비</Text>
        </View>
      </View>
    </View>
  );
}

type NutrientProps = {
  label: string;
  amount: string;
  percent: number;
  color: string;
};

export function NutrientRing({ label, amount, percent, color }: NutrientProps) {
  const circumference = 2 * Math.PI * 43;
  const filled = fillPercent(percent);
  return (
    <View style={styles.ring}>
      <View style={styles.ringCenter}>
        <Svg width={100} height={100} viewBox="0 0 100 100" aria-hidden>
          <Circle
            cx={50}
            cy={50}
            r={43}
            fill="none"
            stroke={track}
            strokeWidth={9}
          />
          {filled > 0 && (
            <Circle
              cx={50}
              cy={50}
              r={43}
              fill="none"
              stroke={color}
              strokeWidth={9}
              strokeLinecap="round"
              transform="rotate(-90 50 50)"
              strokeDasharray={[circumference, circumference]}
              strokeDashoffset={circumference * (1 - filled / 100)}
            />
          )}
        </Svg>
        <View style={styles.ringText}>
          <Text style={styles.unit}>{percent}%</Text>
          <Text style={styles.ringCaption}>1일 기준치</Text>
        </View>
      </View>
      <Text style={styles.label}>{label}</Text>
      <Text style={styles.ink}>{amount}</Text>
    </View>
  );
}

export function Disclosure({
  children,
  defaultExpanded = false,
}: {
  children: ReactNode;
  defaultExpanded?: boolean;
}) {
  const [expanded, setExpanded] = useState(defaultExpanded);
  return (
    <View style={styles.disclosure}>
      <Pressable
        accessibilityRole="button"
        accessibilityState={{ expanded }}
        onPress={() => setExpanded(!expanded)}
        style={styles.disclosureButton}
      >
        <Svg width={14} height={14} viewBox="0 0 16 16" aria-hidden>
          <Path
            d={expanded ? "m3 10 5-5 5 5" : "m3 6 5 5 5-5"}
            fill="none"
            stroke="#39782C"
            strokeWidth={1.5}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </Svg>
        <Text style={styles.label}>상세 영양정보</Text>
      </Pressable>
      {expanded && children}
    </View>
  );
}

const cupPath =
  "M5 2h34a3 3 0 0 1 3 3.4l-4.5 48A4 4 0 0 1 33.5 57h-23a4 4 0 0 1-4-3.6L2 5.4A3 3 0 0 1 5 2Z";

export function NutrientCup({ label, amount, percent, color }: NutrientProps) {
  const filled = fillPercent(percent);
  const y = 57 - (55 * filled) / 100;
  const inset = 2 + (y - 2) * 0.085;
  const fillPath =
    filled === 100
      ? cupPath
      : y >= 54
        ? `M8 ${y}H36Q36 57 33.5 57h-23Q8 57 8 ${y}Z`
        : `M${inset} ${y}H${44 - inset}L37 54Q36.5 57 33.5 57h-23Q7.5 57 7 54Z`;
  return (
    <View style={styles.cup}>
      <View style={styles.cupLabels}>
        <Text style={styles.label}>{label}</Text>
        <Text style={styles.unit}>{amount}</Text>
        <Text style={styles.caption}>1일 기준치</Text>
      </View>
      <View style={styles.ring}>
        <Svg width={40} height={54} viewBox="0 0 44 59" aria-hidden>
          <Path d={cupPath} fill={track} />
          {filled > 0 && <Path d={fillPath} fill={color} />}
          <Path
            d="M29 18h8m-9 12h8m-9 12h8"
            fill="none"
            stroke="#78876C"
            strokeWidth={2}
            strokeLinecap="round"
          />
        </Svg>
        <Text style={styles.ink}>{percent}%</Text>
      </View>
    </View>
  );
}

export function ProgressRow({
  label,
  amount,
  percent,
  color,
  showFill = true,
}: NutrientProps & { showFill?: boolean }) {
  return (
    <View style={styles.progress}>
      <Text style={styles.ink}>{label}</Text>
      <Text style={[styles.unit, !showFill && styles.muted]}>{amount}</Text>
      <View style={styles.track}>
        {showFill && (
          <View
            style={[
              styles.fill,
              { width: `${fillPercent(percent)}%`, backgroundColor: color },
            ]}
          />
        )}
      </View>
      <View style={styles.progressCaption}>
        <Text style={styles.caption}>하루기준</Text>
        <Text style={[styles.ink, !showFill && styles.muted]}>{percent}%</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  muted: { color: muted },
  caption: { color: muted, fontSize: 11 },
  basisGroup: { gap: 6 },
  ink: { color: ink, fontSize: 14 },
  label: { color: ink, fontSize: 16, fontWeight: "600" },
  basis: {
    flexDirection: "row",
    flexWrap: "wrap",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 12,
  },
  segment: {
    flexDirection: "row",
    backgroundColor: track,
    borderRadius: 14,
    padding: 2,
  },
  option: { paddingHorizontal: 12, paddingVertical: 8, borderRadius: 12 },
  active: { backgroundColor: "#FFF" },
  amount: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    borderWidth: 1,
    borderColor: "#E2EAE1",
    padding: 8,
    borderRadius: 12,
  },
  amountText: { color: ink, fontSize: 20, minWidth: 40, padding: 0 },
  amountInput: { width: 64 },
  summary: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    flexWrap: "wrap",
    gap: 24,
  },
  calories: { color: "#000", fontSize: 36, fontWeight: "700" },
  unit: { color: ink, fontSize: 22, fontWeight: "600" },
  metric: { flexDirection: "row", alignItems: "center", gap: 8 },
  ring: { alignItems: "center", gap: 4 },
  ringCenter: {
    position: "relative",
    alignItems: "center",
    justifyContent: "center",
  },
  ringText: { position: "absolute", alignItems: "center" },
  ringCaption: { color: muted, fontSize: 9 },
  disclosure: { gap: 12 },
  disclosureButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    minHeight: 44,
  },
  cup: { flexDirection: "row", alignItems: "center", gap: 8 },
  cupLabels: { gap: 4 },
  progress: { gap: 6 },
  progressCaption: { flexDirection: "row", alignItems: "center", gap: 6 },
  track: {
    height: 8,
    borderRadius: 4,
    backgroundColor: "#E2EAE1",
    overflow: "hidden",
  },
  fill: { height: "100%", borderRadius: 4 },
});
