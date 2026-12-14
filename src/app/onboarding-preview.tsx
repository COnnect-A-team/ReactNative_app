import { useState } from "react";
import { ScrollView, StyleSheet, View } from "react-native";
import {
  ImportanceRow,
  type Importance,
} from "../components/onboarding/ImportanceRow";
import {
  StepProgress,
  type StepState,
} from "../components/onboarding/StepProgress";

const importanceExamples = ["high", "normal", "low"] as const;
const stepExamples = [1, 2, 3, 4, 5, "complete"] as const;
const previousStep = { 2: 1, 3: 2, 4: 3, 5: 4, complete: 5 } as const;

function ImportanceExample({ initial }: { initial: Importance }) {
  const [value, setValue] = useState(initial);
  return (
    <View style={styles.importanceCell}>
      <ImportanceRow nutrient="단백질" value={value} onChange={setValue} />
    </View>
  );
}

function ProgressExample({ initial }: { initial: StepState }) {
  const [step, setStep] = useState(initial);
  return (
    <View style={styles.progressCell}>
      {step === 1 ? (
        <StepProgress step={1} />
      ) : (
        <StepProgress step={step} onBack={() => setStep(previousStep[step])} />
      )}
    </View>
  );
}

export default function OnboardingPreview() {
  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <View style={styles.board}>
        <ScrollView horizontal contentContainerStyle={styles.importance}>
          {importanceExamples.map((initial) => (
            <ImportanceExample key={initial} initial={initial} />
          ))}
        </ScrollView>
        <View style={styles.progress}>
          {stepExamples.map((initial) => (
            <ProgressExample key={initial} initial={initial} />
          ))}
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { backgroundColor: "#FFF" },
  content: { alignItems: "center", paddingHorizontal: 24, paddingVertical: 64 },
  board: { width: "100%", maxWidth: 1140, gap: 76 },
  importance: {
    flexGrow: 1,
    flexDirection: "row",
    gap: 40,
    paddingBottom: 8,
  },
  importanceCell: { flexBasis: 220, flexGrow: 1, maxWidth: 332 },
  progress: {
    width: "100%",
    maxWidth: 800,
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    rowGap: 48,
  },
  progressCell: { width: "44.5%" },
});
