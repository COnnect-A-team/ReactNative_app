import { StyleSheet, Text, View } from "react-native";

export function TableRow({
  nutrient,
  unit,
  values,
  highlightedId,
}: {
  nutrient: string;
  unit: string;
  values: readonly { id: string; name: string; value: number | null }[];
  highlightedId?: string;
}) {
  return (
    <View style={styles.row}>
      <View style={styles.heading}>
        <Text style={styles.name}>{nutrient}</Text>
        <Text style={styles.unit}>{unit}</Text>
      </View>
      {values.map(({ id, name, value }) => {
        const missing = value === null || !Number.isFinite(value) || value < 0;
        const label = missing ? "—" : value.toFixed(1);
        return (
          <View
            key={id}
            style={[
              styles.cell,
              !missing && id === highlightedId && styles.highlighted,
            ]}
          >
            <Text
              accessibilityLabel={`${name}, ${missing ? "데이터 없음" : `${label} ${unit}`}`}
              style={[styles.value, missing && styles.missing]}
            >
              {label}
            </Text>
          </View>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    minHeight: 56,
    borderRadius: 8,
    padding: 8,
  },
  highlighted: { backgroundColor: "#F0F6E7" },
  heading: { flex: 1.15 },
  name: { color: "#19211C", fontSize: 14, fontWeight: "600" },
  unit: { marginTop: 3, color: "#69756C", fontSize: 12 },
  cell: { flex: 1, minHeight: 36, justifyContent: "center", borderRadius: 8 },
  value: {
    textAlign: "center",
    color: "#19211C",
    fontSize: 16,
    fontVariant: ["tabular-nums"],
  },
  missing: { color: "#69756C" },
});
