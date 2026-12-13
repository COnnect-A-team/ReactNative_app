import { useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

const options = [
  { value: "name", label: "이름순" },
  { value: "recommended", label: "추천순" },
  { value: "accuracy", label: "정확도순" },
] as const;

export type SortOrder = (typeof options)[number]["value"];

type SortSelectProps = {
  value: SortOrder;
  onChange: (value: SortOrder) => void;
  defaultExpanded?: boolean;
};

export function SortSelect({
  value,
  onChange,
  defaultExpanded = false,
}: SortSelectProps) {
  const [expanded, setExpanded] = useState(defaultExpanded);
  const label = options.find((option) => option.value === value)?.label;

  return (
    <View style={styles.select}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`정렬, ${label}`}
        aria-expanded={expanded}
        onPress={() => setExpanded((open) => !open)}
        style={styles.row}
      >
        <Text style={[styles.label, styles.active]}>{label}</Text>
        <View style={[styles.arrow, expanded && styles.arrowUp]} />
      </Pressable>
      {expanded && (
        <View style={styles.menu}>
          {options.map((option) => {
            const selected = option.value === value;
            return (
              <Pressable
                key={option.value}
                accessibilityRole="button"
                accessibilityLabel={option.label}
                aria-pressed={selected}
                style={styles.row}
                onPress={() => {
                  setExpanded(false);
                  onChange(option.value);
                }}
              >
                <Text style={styles.label}>{option.label}</Text>
                {selected && <Text style={styles.active}>✓</Text>}
              </Pressable>
            );
          })}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  select: { width: 248, maxWidth: "100%" },
  row: {
    minHeight: 44,
    paddingHorizontal: 14,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  label: { fontSize: 13, color: "#19211C" },
  active: { color: "#39782B" },
  menu: {
    marginTop: 5,
    borderWidth: 1,
    borderColor: "#E0E9DC",
    borderRadius: 12,
    paddingVertical: 6,
    backgroundColor: "#FFF",
  },
  arrow: {
    width: 7,
    height: 7,
    borderBottomWidth: 1,
    borderRightWidth: 1,
    borderColor: "#39782B",
    transform: [{ rotate: "45deg" }],
  },
  arrowUp: { transform: [{ rotate: "225deg" }] },
});
