import { ScrollView, StyleSheet, View } from "react-native";
import { NoticeBanner } from "../components/feedback/NoticeBanner";

export default function NoticePreview() {
  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <View style={styles.banners}>
        <NoticeBanner variant="nutritionMissing" />
        <NoticeBanner variant="saleStopped" />
        <NoticeBanner variant="recall" />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { backgroundColor: "#FFF" },
  content: { alignItems: "center", padding: 24 },
  banners: { width: "100%", maxWidth: 360, gap: 16 },
});
