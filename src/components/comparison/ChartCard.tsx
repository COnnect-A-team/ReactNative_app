import { StyleSheet, Text, View } from "react-native";

type Entry = {
  id: string;
  name: string;
  value: number | null;
  missing?: boolean;
};
const isMeasured = (value: number | null): value is number =>
  value !== null && Number.isFinite(value) && value >= 0;

export function ChartCard({
  nutrient,
  unit,
  basis,
  entries,
}: {
  nutrient: string;
  unit: string;
  basis: string;
  entries: readonly Entry[];
}) {
  const max = entries.reduce(
    (largest, { value, missing }) =>
      !missing && isMeasured(value) ? Math.max(largest, value) : largest,
    0,
  );

  return (
    <View style={styles.card}>
      <View style={styles.line}>
        <Text accessibilityRole="header" style={styles.title}>
          {nutrient} 비교
        </Text>
        <Text style={styles.muted}>
          {unit} / {basis}
        </Text>
      </View>
      {entries.map(({ id, name, value, missing }) => {
        const measured = isMeasured(value);
        return (
          <View key={id} style={styles.entry}>
            <View style={styles.line}>
              <Text style={styles.name}>{name}</Text>
              {measured ? (
                <Text
                  accessibilityLabel={missing ? "데이터 없음" : undefined}
                  style={[styles.value, missing && styles.missing]}
                >
                  {value.toFixed(1)} {unit}
                </Text>
              ) : (
                <Text style={styles.muted}>데이터 없음</Text>
              )}
            </View>
            <View style={styles.track}>
              {!missing && measured && max > 0 && (
                <View
                  style={[styles.bar, { width: `${(value / max) * 100}%` }]}
                />
              )}
            </View>
          </View>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 12,
    backgroundColor: "#F0F6E7",
    paddingHorizontal: 14,
    paddingTop: 20,
    paddingBottom: 33,
    gap: 22,
  },
  entry: { gap: 11 },
  line: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 8,
  },
  title: {
    color: "#3D792E",
    fontSize: 17,
    lineHeight: 24,
    fontWeight: "600",
    flexShrink: 1,
  },
  name: { color: "#19211C", fontSize: 14, flexShrink: 1 },
  value: { color: "#19211C", fontSize: 16, lineHeight: 20, fontWeight: "500" },
  missing: { color: "#78837B" },
  muted: { color: "#69756C", fontSize: 12 },
  track: {
    height: 8,
    marginRight: 24,
    backgroundColor: "#E2EAE1",
    borderRadius: 4,
    overflow: "hidden",
  },
  bar: { height: "100%", backgroundColor: "#94C443", borderRadius: 4 },
});
