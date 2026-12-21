import {
  Image,
  Pressable,
  StyleSheet,
  Text,
  View,
  type ImageSourcePropType,
} from "react-native";

type ResultRowProps = {
  name: string;
  category: string;
  image: ImageSourcePropType;
} & (
  | { status: "missing" }
  | {
      status?: "sale-stopped" | "recall";
      selected: boolean;
      onSelectedChange: (selected: boolean) => void;
    }
);

const warnings = { "sale-stopped": "판매중지", recall: "회수 대상" };

export function ResultRow(props: ResultRowProps) {
  const { name, category, image, status } = props;
  const warning = status === "sale-stopped" || status === "recall";
  const selected = props.status !== "missing" && props.selected;

  return (
    <View
      style={[
        styles.row,
        selected && styles.selectedRow,
        warning && styles.warningRow,
      ]}
    >
      <Image source={image} resizeMode="cover" style={styles.image} />
      <View style={styles.labels}>
        <Text style={styles.name} numberOfLines={1}>
          {name}
        </Text>
        <Text style={styles.meta}>{category}</Text>
      </View>
      {warning && <Text style={styles.badge}>{warnings[status]}</Text>}
      {props.status === "missing" ? (
        <Text style={styles.meta}>정보 없음</Text>
      ) : (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={`${name} ${selected ? "선택 해제" : "추가"}`}
          aria-pressed={selected}
          onPress={() => props.onSelectedChange(!selected)}
          style={styles.action}
        >
          <Text style={[styles.icon, selected && styles.check]}>
            {selected ? "✓" : "+"}
          </Text>
        </Pressable>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    minHeight: 100,
    borderRadius: 12,
    padding: 16,
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  selectedRow: { backgroundColor: "#EFF5E6" },
  warningRow: { backgroundColor: "#FDF5F5" },
  image: {
    width: 60,
    height: 60,
    borderRadius: 10,
    backgroundColor: "#F6F0E9",
  },
  labels: { flex: 1, minWidth: 0, gap: 5 },
  name: { fontSize: 21, color: "#19211C", fontWeight: "500" },
  meta: { fontSize: 12, color: "#69756C" },
  badge: {
    borderWidth: 1,
    borderColor: "#F5AAB0",
    backgroundColor: "#FAE9EB",
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 6,
    color: "#B21F2D",
    fontSize: 12,
    textAlign: "center",
  },
  action: {
    minWidth: 32,
    minHeight: 44,
    alignItems: "center",
    justifyContent: "center",
  },
  icon: { color: "#19211C", fontSize: 24 },
  check: { color: "#39782B" },
});
