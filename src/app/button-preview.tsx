import { useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import Svg, { Path } from "react-native-svg";

import { IconButton } from "../components/IconButton";
import { TextButton } from "../components/TextButton";

const tones = ["primary", "neutral", "destructive"] as const;

function renderPlus(color: string) {
  return (
    <Svg width={20} height={20} viewBox="0 0 20 20">
      <Path
        d="M3 10h14M10 3v14"
        stroke={color}
        strokeWidth={2}
        strokeLinecap="round"
      />
    </Svg>
  );
}

export default function ButtonPreview() {
  const [count, setCount] = useState(0);
  const increment = () => setCount((value) => value + 1);

  return (
    <View style={styles.preview}>
      <Text accessibilityRole="header">아이콘 버튼</Text>
      <View style={styles.row}>
        <IconButton
          accessibilityLabel="추가"
          renderIcon={renderPlus}
          onPress={increment}
        />
        <IconButton
          accessibilityLabel="테두리 있는 추가"
          renderIcon={renderPlus}
          onPress={increment}
          variant="outlined"
        />
        <IconButton
          accessibilityLabel="비활성 추가"
          renderIcon={renderPlus}
          onPress={increment}
          disabled
        />
      </View>
      <Text accessibilityRole="header">텍스트 버튼</Text>
      <View style={styles.row}>
        {tones.map((tone) => (
          <View key={tone}>
            <TextButton label="취소" tone={tone} onPress={increment} />
            <TextButton label="취소" tone={tone} onPress={increment} disabled />
          </View>
        ))}
      </View>
      <Text accessibilityLiveRegion="polite">동작 실행 횟수 {count}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  preview: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    alignItems: "center",
    gap: 16,
    padding: 24,
  },
  row: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    gap: 16,
  },
});
