import { StyleSheet, View } from "react-native";

import { FoodStatusBadge } from "../components/FoodStatusBadge";

export default function FoodStatusPreview() {
  return (
    <View style={styles.preview}>
      <FoodStatusBadge status="sale-stopped" />
      <FoodStatusBadge status="recall" />
    </View>
  );
}

const styles = StyleSheet.create({
  preview: {
    flex: 1,
    flexDirection: "row",
    flexWrap: "wrap",
    alignContent: "flex-start",
    justifyContent: "center",
    gap: 24,
    padding: 24,
    backgroundColor: "#FFFFFF",
  },
});
