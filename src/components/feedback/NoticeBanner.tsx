import { StyleSheet, Text, View } from "react-native";

const notices = {
  nutritionMissing: {
    title: "일부 영양정보를 비교할 수 없어요",
    message: "누락된 값은 0이 아닌 ‘정보 없음’으로 표시합니다.",
  },
  saleStopped: {
    title: "판매중지 안내",
    message:
      "판매중지 정보가 확인된 식품이에요. 구매 전 최신 공지를 확인해 주세요.",
  },
  recall: {
    title: "회수 대상 안내",
    message:
      "회수 정보가 확인된 식품이에요. 회수 공지에서 대상 제품을 확인해 주세요.",
  },
} as const;

export function NoticeBanner({ variant }: { variant: keyof typeof notices }) {
  const warning = variant !== "nutritionMissing";
  const { title, message } = notices[variant];

  return (
    <View style={[styles.banner, warning && styles.warning]}>
      <View style={styles.heading}>
        {warning && <View style={styles.dot} />}
        <Text style={[styles.title, warning && styles.warningText]}>
          {title}
        </Text>
      </View>
      <Text style={[styles.message, warning && styles.warningText]}>
        {message}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  banner: {
    padding: 12,
    gap: 6,
    borderRadius: 8,
    backgroundColor: "#FAF6ED",
    borderWidth: 1,
    borderColor: "transparent",
  },
  warning: {
    minHeight: 78,
    backgroundColor: "#FEF0F0",
    borderColor: "#FFAAAC",
  },
  heading: { flexDirection: "row", alignItems: "center", gap: 8 },
  dot: { width: 11, height: 11, borderRadius: 6, backgroundColor: "#B11C30" },
  title: { color: "#925312", fontSize: 14, fontWeight: "600", flexShrink: 1 },
  message: { color: "#68756B", fontSize: 12, lineHeight: 16 },
  warningText: { color: "#A91D2C" },
});
