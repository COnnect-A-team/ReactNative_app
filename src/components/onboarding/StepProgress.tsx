import { Pressable, StyleSheet, Text, View } from "react-native";
import Svg, { Path } from "react-native-svg";

const steps = [1, 2, 3, 4, 5] as const;
type Step = (typeof steps)[number];
export type StepState = Step | "complete";

type StepProgressProps =
  | { step: 1; onBack?: never }
  | { step: Exclude<StepState, 1>; onBack: () => void };

export function StepProgress({ step, onBack }: StepProgressProps) {
  const completed = step === "complete";
  const current = completed ? 5 : step;
  const status = completed ? "완료" : `${step} / 5`;

  return (
    <View style={styles.progress}>
      <View style={styles.header}>
        {step === 1 ? (
          <Text style={styles.brand}>NutriPick</Text>
        ) : (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="이전 단계"
            hitSlop={10}
            onPress={onBack}
            style={styles.back}
          >
            <Svg width={16} height={16} viewBox="0 0 16 16" aria-hidden>
              <Path
                d="m10 3-5 5 5 5"
                fill="none"
                stroke="#19211C"
                strokeWidth={1.5}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </Svg>
          </Pressable>
        )}
        <Text style={styles.status} accessibilityLiveRegion="polite">
          {status}
        </Text>
      </View>
      <View
        accessibilityRole="progressbar"
        accessibilityLabel="온보딩 진행도"
        accessibilityValue={{ min: 0, max: 5, now: current, text: status }}
        style={styles.segments}
      >
        {steps.map((segment) => (
          <View
            key={segment}
            style={[styles.segment, segment <= current && styles.filled]}
          />
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  progress: { gap: 32 },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    minHeight: 22,
  },
  brand: { color: "#39782C", fontSize: 15, fontWeight: "500" },
  back: {
    width: 22,
    height: 22,
    justifyContent: "center",
    alignItems: "center",
  },
  status: { color: "#78827A", fontSize: 15, fontWeight: "500" },
  segments: { flexDirection: "row", gap: 6 },
  segment: { flex: 1, height: 4, borderRadius: 2, backgroundColor: "#E2EAE1" },
  filled: { backgroundColor: "#94C443" },
});
