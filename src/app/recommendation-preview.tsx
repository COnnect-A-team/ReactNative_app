import { useEffect, useState } from "react";
import { ScrollView, StyleSheet, View } from "react-native";
import { AIExplanation } from "../components/recommendation/AIExplanation";
import { RankRow } from "../components/recommendation/RankRow";

const explanation =
  "그룹 기준은 단백질 ↑(높음), 지방 ↓(보통)입니다. 100mL 환산 기준 저지방 서울우유는 단백질 3.5g, 지방 1.0g으로 예시 비교에서 가장 적합합니다.";
const loadingMessage =
  "이 그룹의 단백질 ↑(높음)·지방 ↓(보통) 기준으로 AI 설명을 생성하고 있어요.";
const food = {
  rank: 1,
  foodName: "저지방 서울우유",
  score: 92,
  nutrientSummary: "단백질 7.0g · 지방 2.0g (200mL 기준)",
};

export default function RecommendationPreview() {
  const [retryState, setRetryState] = useState<
    "error" | "loading" | "complete"
  >("error");

  useEffect(() => {
    if (retryState !== "loading") return;
    const timer = setTimeout(() => setRetryState("complete"), 900);
    return () => clearTimeout(timer);
  }, [retryState]);

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <View style={styles.board}>
        <View style={styles.cards}>
          <View style={styles.card}>
            <AIExplanation status="complete" explanation={explanation} />
          </View>
          <View style={styles.card}>
            <AIExplanation status="loading" message={loadingMessage} />
          </View>
          <View style={styles.card}>
            {retryState === "error" && (
              <AIExplanation
                status="error"
                onRetry={() => setRetryState("loading")}
              />
            )}
            {retryState === "loading" && (
              <AIExplanation status="loading" message={loadingMessage} />
            )}
            {retryState === "complete" && (
              <AIExplanation status="complete" explanation={explanation} />
            )}
          </View>
        </View>
        <View style={styles.ranks}>
          <RankRow {...food} />
          <RankRow {...food} highlighted={false} />
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { backgroundColor: "#FFF" },
  content: { alignItems: "center", paddingHorizontal: 24, paddingVertical: 64 },
  board: {
    width: "100%",
    maxWidth: 1420,
    flexDirection: "row",
    flexWrap: "wrap",
    alignItems: "flex-start",
    gap: 48,
  },
  cards: {
    flexBasis: 690,
    flexGrow: 1,
    flexShrink: 1,
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 32,
  },
  card: { flexBasis: 310, flexShrink: 1, flexGrow: 1, maxWidth: 360 },
  ranks: { flexBasis: 340, flexGrow: 1, flexShrink: 1, maxWidth: 380, gap: 36 },
});
