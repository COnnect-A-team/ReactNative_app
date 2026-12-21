import { useState } from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { GuideCard } from "../components/tutorial/GuideCard";

const examples = [
  {
    step: 1,
    section: "시작하기",
    title: "NutriPick에 오신 걸 환영해요",
    description: "식품을 검색하고 영양정보를 비교해 보세요.",
  },
  {
    step: 5,
    section: "식품 검색",
    title: "비교할 식품을 선택해요",
    description:
      "검색창에서 식품을 찾고 결과를 누르면 영양정보를 볼 수 있어요.",
  },
  {
    step: 11,
    section: "맞춤형 추천",
    title: "관심 영양소 기준 추천을 확인해요",
    description:
      "선택한 기준의 추천 순위를 확인하세요. 점수는 건강 진단이 아니에요.",
  },
];

export default function TutorialPreview() {
  const [feedback, setFeedback] = useState("");

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <View style={styles.board}>
        {examples.map((example) => (
          <View key={example.step} style={styles.example}>
            <GuideCard
              {...example}
              totalSteps={11}
              onPrevious={() =>
                setFeedback(`이전 단계 요청 · ${example.step - 1} / 11`)
              }
              onNext={() =>
                setFeedback(`다음 단계 요청 · ${example.step + 1} / 11`)
              }
              onComplete={() => setFeedback("튜토리얼 완료")}
            />
          </View>
        ))}
      </View>
      {feedback !== "" && (
        <Text accessibilityLiveRegion="polite" style={styles.feedback}>
          {feedback}
        </Text>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { backgroundColor: "#FCFCFC" },
  content: { alignItems: "center", paddingHorizontal: 24, paddingVertical: 64 },
  board: {
    width: "100%",
    maxWidth: 1050,
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    columnGap: 40,
    rowGap: 72,
  },
  example: { flexBasis: 350, maxWidth: 460, flexGrow: 1, flexShrink: 1 },
  feedback: { marginTop: 24, color: "#39782C", fontSize: 14 },
});
