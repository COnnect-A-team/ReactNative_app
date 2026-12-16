import { Pressable, StyleSheet, Text, View } from "react-native";
import Svg, { Path } from "react-native-svg";

const ink = "#19211C";
const muted = "#78827A";
const border = "#E2EAE1";
const green = "#39782C";
const lime = "#94C443";
const selectedBackground = "#EFF5E6";

type SelectionProps = {
  label: string;
  selected: boolean;
  onPress: () => void;
};

type DescribedSelectionProps = SelectionProps & { description: string };

function Check({ color }: { color: string }) {
  return (
    <Svg width={16} height={16} viewBox="0 0 16 16" aria-hidden>
      <Path
        d="m3 8 3 3 7-7"
        fill="none"
        stroke={color}
        strokeWidth={1.3}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

export function GroupRow({
  label,
  selected,
  onPress,
  disabled = false,
}: SelectionProps & { disabled?: boolean }) {
  return (
    <Pressable
      accessibilityRole="radio"
      accessibilityState={{ checked: selected, disabled }}
      disabled={disabled}
      onPress={onPress}
      style={[
        styles.group,
        selected && styles.selected,
        disabled && styles.disabled,
      ]}
    >
      <Text
        style={[
          styles.groupLabel,
          selected && styles.green,
          disabled && styles.muted,
        ]}
      >
        {label}
      </Text>
    </Pressable>
  );
}

export function NutrientTile({ label, selected, onPress }: SelectionProps) {
  return (
    <Pressable
      accessibilityRole="checkbox"
      accessibilityState={{ checked: selected }}
      onPress={onPress}
      style={[styles.tile, selected && styles.selected]}
    >
      <View style={styles.checkSlot}>
        {selected && <Check color={green} />}
      </View>
      <Text style={[styles.tileLabel, selected && styles.selectedTileLabel]}>
        {label}
      </Text>
    </Pressable>
  );
}

export function OptionCard({
  label,
  description,
  selected,
  onPress,
}: DescribedSelectionProps) {
  return (
    <Pressable
      accessibilityRole="checkbox"
      accessibilityState={{ checked: selected }}
      onPress={onPress}
      style={[styles.card, selected && styles.selected]}
    >
      <View style={styles.copy}>
        <Text style={styles.cardTitle}>{label}</Text>
        <Text style={styles.cardDescription}>{description}</Text>
      </View>
      <View
        style={[
          styles.circle,
          styles.cardCircle,
          selected && styles.checkedCircle,
        ]}
      >
        {selected && <Check color={ink} />}
      </View>
    </Pressable>
  );
}

export function RadioRow({
  label,
  description,
  selected,
  onPress,
}: DescribedSelectionProps) {
  return (
    <Pressable
      accessibilityRole="radio"
      accessibilityState={{ checked: selected }}
      onPress={onPress}
      style={styles.radioRow}
    >
      <SelectionCopy label={label} description={description} />
      <View style={[styles.circle, selected && styles.selectedRadio]} />
    </Pressable>
  );
}

function SelectionCopy({
  label,
  description,
}: Pick<DescribedSelectionProps, "label" | "description">) {
  return (
    <View style={styles.copy}>
      <Text style={styles.title}>{label}</Text>
      <Text style={styles.description}>{description}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  group: {
    minHeight: 60,
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 30,
    borderWidth: 1,
    borderColor: "transparent",
    backgroundColor: "#F6F6F6",
    alignItems: "center",
    justifyContent: "center",
  },
  groupLabel: {
    color: ink,
    fontSize: 16,
    fontWeight: "500",
    textAlign: "center",
  },
  disabled: { borderColor: "transparent", backgroundColor: "#EEF2EF" },
  muted: { color: muted },
  selected: { borderColor: lime, backgroundColor: selectedBackground },
  green: { color: green },
  tile: {
    minHeight: 70,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingVertical: 8,
    gap: 8,
    borderWidth: 1,
    borderColor: border,
    borderRadius: 14,
    backgroundColor: "#FFF",
  },
  checkSlot: { width: 16 },
  tileLabel: { flex: 1, color: ink, fontSize: 16 },
  selectedTileLabel: { color: green, fontWeight: "600" },
  card: {
    width: "100%",
    minHeight: 96,
    flexDirection: "row",
    alignItems: "center",
    gap: 16,
    paddingHorizontal: 16,
    paddingVertical: 20,
    borderWidth: 1,
    borderColor: border,
    borderRadius: 16,
    backgroundColor: "#FFF",
  },
  copy: { flex: 1, minWidth: 0, gap: 6 },
  cardTitle: { color: ink, fontSize: 17, lineHeight: 22, fontWeight: "600" },
  cardDescription: { color: muted, fontSize: 15, lineHeight: 20 },
  title: { color: ink, fontSize: 16, fontWeight: "600" },
  description: { color: muted, fontSize: 14 },
  circle: {
    width: 27,
    height: 27,
    borderRadius: 14,
    borderWidth: 2,
    borderColor: muted,
    alignItems: "center",
    justifyContent: "center",
  },
  cardCircle: { borderColor: border, width: 29, height: 29, borderRadius: 15 },
  checkedCircle: { borderColor: lime, backgroundColor: lime },
  radioRow: {
    minHeight: 80,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 12,
    gap: 16,
  },
  selectedRadio: { borderColor: "#0087FF", borderWidth: 3 },
});
