import { StyleSheet, Text, View } from "react-native";

export type FoodStatus = "sale-stopped" | "recall";

const variants = {
  "sale-stopped": {
    label: "판매중지",
    backgroundColor: "#FDF2F2",
    borderColor: "#F3ACAC",
    color: "#B93232",
  },
  recall: {
    label: "회수 대상",
    backgroundColor: "#FFF4EB",
    borderColor: "#F5C9A2",
    color: "#9A4915",
  },
} satisfies Record<
  FoodStatus,
  { label: string; backgroundColor: string; borderColor: string; color: string }
>;

export function FoodStatusBadge({ status }: { status: FoodStatus }) {
  const { label, backgroundColor, borderColor, color } = variants[status];

  return (
    <View style={[styles.badge, { backgroundColor, borderColor }]}>
      <Text style={[styles.label, { color }]}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    alignSelf: "flex-start",
    alignItems: "center",
    justifyContent: "center",
    minWidth: 124,
    minHeight: 34,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderWidth: 1,
    borderRadius: 999,
  },
  label: {
    fontSize: 12,
    fontWeight: "600",
    textAlign: "center",
  },
});
