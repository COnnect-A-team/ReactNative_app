import { Alert, ScrollView, StyleSheet, View } from "react-native";
import { FoodThumbnail } from "../components/media/FoodThumbnail";
import { MenuRow } from "../components/navigation/MenuRow";

export default function MediaNavigationPreview() {
  const title = "비교 그룹 및 기록";
  const openExample = () => Alert.alert(title, "저장한 비교 그룹과 최근 활동");

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <View style={styles.board}>
        <View style={styles.thumbnails}>
          <FoodThumbnail size="small" accessibilityLabel="작은 식품 썸네일" />
          <FoodThumbnail size="large" accessibilityLabel="큰 식품 썸네일" />
        </View>
        <View style={styles.rows}>
          <MenuRow
            title={title}
            description="저장한 비교 그룹과 최근 활동"
            onPress={openExample}
          />
          <MenuRow title={title} onPress={openExample} />
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { backgroundColor: "#FFF" },
  content: { alignItems: "center", paddingHorizontal: 24, paddingVertical: 72 },
  board: { width: "100%", maxWidth: 380, gap: 282 },
  thumbnails: { flexDirection: "row", alignItems: "flex-start", gap: 124 },
  rows: { gap: 46 },
});
