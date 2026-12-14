import { ScrollView, StyleSheet, View } from "react-native";
import { Icon } from "../components/icons/Icon";

export default function IconsPreview() {
  return (
    <ScrollView contentContainerStyle={styles.content} style={styles.screen}>
      <View style={styles.grid}>
        <Icon name="arrowDown" size={32} />
        <Icon name="arrowUp" size={32} />
        <Icon name="chevronLeft" size={32} />
        <View style={styles.pair}>
          <Icon name="bell" size={32} />
          <Icon name="bell" size={32} unread />
        </View>
        <Icon name="check" size={32} />
        <Icon name="chevronDown" size={32} />
        <Icon name="chevronRight" size={32} />
        <Icon name="chevronUp" size={32} />
        <Icon name="close" size={32} />
        <Icon name="edit" size={32} />
        <Icon name="filter" size={32} />
        <View style={styles.pair}>
          <Icon name="heart" size={32} />
          <Icon name="heart" size={32} selected />
        </View>
        <Icon name="more" size={32} />
        <Icon name="plus" size={32} />
        <Icon name="search" size={32} />
        <Icon name="trash" size={32} />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { backgroundColor: "#FFF" },
  content: { alignItems: "center", paddingHorizontal: 32, paddingVertical: 64 },
  grid: {
    width: "100%",
    maxWidth: 840,
    flexDirection: "row",
    flexWrap: "wrap",
    alignItems: "center",
    columnGap: 48,
    rowGap: 40,
  },
  pair: { flexDirection: "row", gap: 16 },
});
