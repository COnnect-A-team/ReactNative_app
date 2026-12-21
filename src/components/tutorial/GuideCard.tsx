import { Pressable, StyleSheet, Text, View } from "react-native";
import Button from "../Button";

type GuideCardProps = {
  step: number;
  totalSteps: number;
  section: string;
  title: string;
  description: string;
  onPrevious: () => void;
  onNext: () => void;
  onComplete: () => void;
};

export function GuideCard({
  step,
  totalSteps,
  section,
  title,
  description,
  onPrevious,
  onNext,
  onComplete,
}: GuideCardProps) {
  const isLast = step === totalSteps;
  const stepLabel = String(step).padStart(2, "0");

  return (
    <View style={styles.card}>
      <Text
        style={styles.step}
      >{`STEP ${stepLabel} / ${totalSteps} · ${section}`}</Text>
      <Text accessibilityRole="header" style={styles.title}>
        {title}
      </Text>
      <Text style={styles.description}>{description}</Text>
      <View style={styles.actions}>
        {step > 1 && (
          <Pressable
            accessibilityRole="button"
            onPress={onPrevious}
            style={styles.previous}
          >
            <Text style={styles.previousLabel}>이전</Text>
          </Pressable>
        )}
        <Button
          label={isLast ? "완료 ✓" : "다음 →"}
          onPress={isLast ? onComplete : onNext}
          style={styles.primary}
          textStyle={styles.primaryLabel}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    minHeight: 224,
    paddingHorizontal: 24,
    paddingVertical: 20,
    borderRadius: 22,
    backgroundColor: "#FFF",
    boxShadow: "0px 6px 18px rgba(25, 33, 28, 0.14)",
    elevation: 5,
  },
  step: { color: "#39782C", fontSize: 13, fontWeight: "500" },
  title: {
    color: "#19211C",
    fontSize: 20,
    lineHeight: 26,
    fontWeight: "600",
    marginTop: 14,
  },
  description: {
    color: "#78827A",
    fontSize: 15,
    lineHeight: 20,
    marginTop: 22,
  },
  actions: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: "auto",
    paddingTop: 16,
    paddingRight: 20,
  },
  previous: { minHeight: 44, minWidth: 44, justifyContent: "center" },
  previousLabel: { color: "#78827A", fontSize: 15 },
  primary: {
    width: 92,
    height: 44,
    paddingHorizontal: 0,
    borderRadius: 11,
    backgroundColor: "#39782C",
    marginLeft: "auto",
  },
  primaryLabel: { fontSize: 15, fontWeight: "500" },
});
