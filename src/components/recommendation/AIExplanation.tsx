import { Pressable, StyleSheet, Text, View } from "react-native";

type AIExplanationProps =
  | { status: "complete"; explanation: string }
  | { status: "loading"; message: string }
  | { status: "error"; onRetry: () => void };

const failureMessage =
  "AI 설명 생성에 실패했습니다. 그룹에 설정한 관심 영양소 기준과 제품 추천 순위는 유지됩니다.";

export function AIExplanation(props: AIExplanationProps) {
  const message =
    props.status === "complete"
      ? props.explanation
      : props.status === "loading"
        ? props.message
        : failureMessage;

  return (
    <View
      style={styles.card}
      accessibilityState={{ busy: props.status === "loading" }}
    >
      <View style={styles.header}>
        <Text accessibilityRole="header" style={styles.title}>
          AI 비교 설명
        </Text>
        <Text style={styles.badge}>참고용</Text>
      </View>
      <Text style={styles.message} accessibilityLiveRegion="polite">
        {message}
      </Text>
      <View style={styles.footer}>
        {props.status === "complete" && (
          <Text style={styles.note}>
            개인 건강 상태에 대한 판단이 아닌 비교 결과 설명입니다.
          </Text>
        )}
        {props.status === "loading" && (
          <View aria-hidden style={styles.skeleton}>
            <View style={styles.bar} />
            <View style={styles.bar} />
            <View style={styles.bar} />
          </View>
        )}
        {props.status === "error" && (
          <Pressable
            accessibilityRole="button"
            onPress={props.onRetry}
            style={({ pressed }) => [styles.retry, pressed && styles.pressed]}
          >
            <Text style={styles.retryLabel}>AI 설명 다시 시도</Text>
          </Pressable>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    minHeight: 166,
    borderRadius: 12,
    backgroundColor: "#EFF5E6",
    paddingHorizontal: 14,
    paddingTop: 12,
    paddingBottom: 12,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 12,
  },
  title: { color: "#19211C", fontSize: 14, fontWeight: "600" },
  badge: { color: "#39782C", fontSize: 10, marginRight: 8 },
  message: { marginTop: 16, color: "#69756C", fontSize: 12, lineHeight: 15 },
  footer: {
    marginTop: "auto",
    paddingTop: 18,
    minHeight: 44,
    justifyContent: "center",
  },
  note: { color: "#69756C", fontSize: 10, lineHeight: 14 },
  skeleton: { flexDirection: "row", gap: 12 },
  bar: { flex: 1, height: 7, borderRadius: 4, backgroundColor: "#E2EAE1" },
  retry: { alignSelf: "flex-start", justifyContent: "center", minHeight: 34 },
  pressed: { opacity: 0.65 },
  retryLabel: { color: "#39782C", fontSize: 12, fontWeight: "500" },
});
