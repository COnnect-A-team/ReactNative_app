import { useState } from "react";
import { ScrollView, StyleSheet, View } from "react-native";
import {
  GroupRow,
  NutrientTile,
  OptionCard,
  RadioRow,
} from "../components/selection/Selection";

const option = {
  label: "비슷한 제품을 비교해요",
  description: "우유, 요거트처럼 제품별 차이를 확인",
};
const radio = { label: "라이트 모드", description: "밝고 깔끔한 화면" };

export default function SelectionPreview() {
  const [group, setGroup] = useState(1);
  const [firstTile, setFirstTile] = useState(false);
  const [secondTile, setSecondTile] = useState(true);
  const [firstOption, setFirstOption] = useState(false);
  const [secondOption, setSecondOption] = useState(true);
  const [selectedRadio, setSelectedRadio] = useState(1);

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <View style={styles.board}>
        <View style={styles.row}>
          <View
            accessibilityRole="radiogroup"
            accessibilityLabel="추가할 그룹"
            style={styles.groupExamples}
          >
            {[0, 1, 2].map((index) => (
              <View key={index} style={styles.group}>
                <GroupRow
                  label="그룹 1"
                  selected={group === index}
                  disabled={index === 2}
                  onPress={() => setGroup(index)}
                />
              </View>
            ))}
          </View>
        </View>
        <View style={styles.row}>
          <View style={styles.tileExamples}>
            <View style={styles.tile}>
              <NutrientTile
                label="단백질"
                selected={firstTile}
                onPress={() => setFirstTile(!firstTile)}
              />
            </View>
            <View style={styles.tile}>
              <NutrientTile
                label="단백질"
                selected={secondTile}
                onPress={() => setSecondTile(!secondTile)}
              />
            </View>
          </View>
          <View style={styles.optionStack}>
            <OptionCard
              {...option}
              selected={firstOption}
              onPress={() => setFirstOption(!firstOption)}
            />
            <OptionCard
              {...option}
              selected={secondOption}
              onPress={() => setSecondOption(!secondOption)}
            />
          </View>
        </View>
        <View style={styles.row}>
          <View
            accessibilityRole="radiogroup"
            accessibilityLabel="화면 모드"
            style={styles.stack}
          >
            {[0, 1].map((index) => (
              <RadioRow
                key={index}
                {...radio}
                selected={selectedRadio === index}
                onPress={() => setSelectedRadio(index)}
              />
            ))}
          </View>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { backgroundColor: "#FFF" },
  content: { alignItems: "center", padding: 24, paddingVertical: 64 },
  board: { width: "100%", maxWidth: 1320, gap: 72 },
  row: {
    flexDirection: "row",
    flexWrap: "wrap",
    alignItems: "flex-start",
    gap: 44,
  },
  groupExamples: {
    flexBasis: 700,
    flexGrow: 1,
    flexShrink: 1,
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 24,
  },
  group: { flexBasis: 170, flexGrow: 1, maxWidth: 300 },
  tileExamples: {
    flexBasis: 350,
    flexGrow: 1,
    flexShrink: 1,
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    maxWidth: 556,
    gap: 24,
  },
  tile: { flexBasis: 145, flexGrow: 1, maxWidth: 224 },
  optionStack: { width: "100%", maxWidth: 456, gap: 36 },
  stack: { flexBasis: 350, flexGrow: 1, flexShrink: 1, maxWidth: 456, gap: 36 },
});
