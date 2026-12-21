import { Pressable, StyleSheet, Text, View } from "react-native";

type CheckboxProps = {
  label: string;
  checked: boolean;
  disabled?: boolean;
  onChange: (checked: boolean) => void;
};

export function Checkbox({
  label,
  checked,
  disabled = false,
  onChange,
}: CheckboxProps) {
  return (
    <Pressable
      accessibilityRole="checkbox"
      accessibilityLabel={label}
      aria-checked={checked}
      aria-disabled={disabled}
      disabled={disabled}
      onPress={() => onChange(!checked)}
      style={[styles.row, disabled && styles.disabled]}
    >
      <View style={[styles.box, checked && styles.checked]}>
        {checked && <Text style={styles.check}>✓</Text>}
      </View>
      <Text style={styles.label}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: "row", alignItems: "center", gap: 10, minHeight: 44 },
  box: {
    width: 20,
    height: 20,
    borderRadius: 4,
    borderWidth: 1,
    borderColor: "#DCE7DA",
    alignItems: "center",
    justifyContent: "center",
  },
  checked: { backgroundColor: "#94C443", borderColor: "#94C443" },
  check: { color: "#19211C", fontSize: 12 },
  label: { color: "#19211C", fontSize: 13, flexShrink: 1 },
  disabled: { opacity: 0.45 },
});
