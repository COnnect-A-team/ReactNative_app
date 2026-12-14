import { Pressable, StyleSheet, Text, View } from "react-native";

const options = [
  { value: "high", label: "높음" },
  { value: "normal", label: "보통" },
  { value: "low", label: "낮음" },
] as const;

export type Importance = (typeof options)[number]["value"];

type ImportanceRowProps = {
  nutrient: string;
  value: Importance;
  onChange: (value: Importance) => void;
};

export function ImportanceRow({
  nutrient,
  value,
  onChange,
}: ImportanceRowProps) {
  return (
    <View style={styles.row}>
      <View style={styles.header}>
        <Text style={styles.nutrient}>{nutrient}</Text>
        <Text style={styles.hint}>우선순위 설정</Text>
      </View>
      <View
        accessibilityRole="radiogroup"
        accessibilityLabel={`${nutrient} 우선순위`}
        style={styles.options}
      >
        {options.map((option) => {
          const checked = value === option.value;
          return (
            <Pressable
              key={option.value}
              accessibilityRole="radio"
              accessibilityState={{ checked }}
              onPress={() => onChange(option.value)}
              style={[styles.option, checked && styles.checked]}
            >
              <Text
                style={[styles.optionLabel, checked && styles.checkedLabel]}
              >
                {option.label}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { gap: 15 },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 8,
  },
  nutrient: { color: "#19211C", fontSize: 15, fontWeight: "500" },
  hint: { color: "#78827A", fontSize: 12 },
  options: { flexDirection: "row", gap: 7 },
  option: {
    flex: 1,
    minHeight: 52,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "transparent",
    backgroundColor: "#F6F6F6",
  },
  checked: { borderColor: "#94C443", backgroundColor: "#EFF5E6" },
  optionLabel: { color: "#78827A", fontSize: 16 },
  checkedLabel: { color: "#39782C", fontWeight: "500" },
});
