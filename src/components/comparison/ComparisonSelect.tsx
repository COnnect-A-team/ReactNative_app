import { useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

export type ComparisonSelectProps<T extends string> = {
  expanded?: boolean;
  onExpandedChange?: (expanded: boolean) => void;
  label: string;
  value: T;
  options: readonly { value: T; label: string }[];
  onChange: (value: T) => void;
};

export function ComparisonSelect<T extends string>({
  label,
  value,
  options,
  onChange,
  expanded: controlledExpanded,
  onExpandedChange,
}: ComparisonSelectProps<T>) {
  const [localExpanded, setLocalExpanded] = useState(false);
  const expanded = options.length > 0 && (controlledExpanded ?? localExpanded);
  function setExpanded(next: boolean) {
    if (controlledExpanded === undefined) setLocalExpanded(next);
    onExpandedChange?.(next);
  }
  const selected = options.find((option) => option.value === value);

  return (
    <View style={styles.select}>
      <ComparisonSelectTrigger
        label={selected?.label ?? label}
        accessibilityLabel={selected ? `${label}, ${selected.label}` : label}
        expanded={expanded}
        disabled={!options.length}
        onPress={() => setExpanded(!expanded)}
      />
      {expanded && (
        <View style={styles.menu}>
          {options.map((option) => (
            <Pressable
              key={option.value}
              accessibilityRole="button"
              accessibilityState={{ selected: option.value === value }}
              onPress={() => {
                setExpanded(false);
                onChange(option.value);
              }}
              style={styles.option}
            >
              <Text style={styles.label}>{option.label}</Text>
              {option.value === value && <Text style={styles.green}>✓</Text>}
            </Pressable>
          ))}
        </View>
      )}
    </View>
  );
}

export function ComparisonSelectTrigger({
  label,
  accessibilityLabel,
  expanded,
  disabled = false,
  onPress,
  soft,
}: {
  label: string;
  accessibilityLabel: string;
  expanded: boolean;
  disabled?: boolean;
  onPress: () => void;
  soft?: boolean;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      accessibilityState={{ expanded, disabled }}
      disabled={disabled}
      onPress={onPress}
      hitSlop={{ top: 3, bottom: 3 }}
      style={[styles.trigger, soft && styles.soft]}
    >
      <Text style={[styles.label, soft && styles.green]}>{label}</Text>
      <View
        style={[
          styles.arrow,
          soft && styles.greenArrow,
          expanded && styles.arrowUp,
        ]}
      />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  select: { width: 184, flexShrink: 1, maxWidth: "100%" },
  trigger: {
    minHeight: 38,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    padding: 8,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#E0E9DC",
  },
  soft: {
    width: 170,
    maxWidth: "100%",
    justifyContent: "space-between",
    paddingLeft: 10,
    paddingRight: 15,
    minHeight: 38,
    borderWidth: 0,
    borderRadius: 11,
    backgroundColor: "#F0F6E7",
  },
  label: { color: "#19211C", fontSize: 12, fontWeight: "500", flexShrink: 1 },
  green: { fontSize: 13, color: "#39782B" },
  arrow: {
    width: 6,
    height: 6,
    borderRightWidth: 1,
    borderBottomWidth: 1,
    borderColor: "#19211C",
    transform: [{ rotate: "45deg" }],
  },
  greenArrow: { borderColor: "#39782B" },
  arrowUp: { transform: [{ rotate: "225deg" }] },
  menu: {
    marginTop: 4,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#E0E9DC",
    backgroundColor: "#FFFFFF",
  },
  option: {
    minHeight: 44,
    paddingHorizontal: 12,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 8,
  },
});
