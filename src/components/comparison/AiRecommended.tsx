import { StyleSheet, Text, View } from "react-native";
import Svg, { Defs, LinearGradient, Path, Stop } from "react-native-svg";

export function AiRecommended({ explanation }: { explanation: string }) {
  return (
    <View style={styles.section}>
      <Svg
        style={{ marginTop: 3 }}
        width={14}
        height={14}
        viewBox="0 0 24 24"
        aria-hidden={true}
      >
        <Defs>
          <LinearGradient
            id="recommendation-sparkle"
            x1="0"
            y1="0"
            x2="0"
            y2="1"
          >
            <Stop offset="0" stopColor="#2BA5E4" />
            <Stop offset="1" stopColor="#A3FF72" />
          </LinearGradient>
        </Defs>
        <Path
          fill="url(#recommendation-sparkle)"
          d="M11 1a1 1 0 0 1 2 0c1.4 6 4 8.6 10 10a1 1 0 0 1 0 2c-6 1.4-8.6 4-10 10a1 1 0 0 1-2 0c-1.4-6-4-8.6-10-10a1 1 0 0 1 0-2c6-1.4 8.6-4 10-10Z"
        />
      </Svg>
      <View style={styles.content}>
        <Text accessibilityRole="header" style={styles.title}>
          AI의 추천 이유
        </Text>
        <Text style={styles.explanation}>{explanation}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 6,
    paddingTop: 3,
  },
  content: { flex: 1, gap: 4 },
  title: { fontSize: 16, lineHeight: 20, fontWeight: "600", color: "#000000" },
  explanation: {
    fontSize: 12,
    lineHeight: 16,
    fontWeight: "500",
    color: "#000000",
  },
});
