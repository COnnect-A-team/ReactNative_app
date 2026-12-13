import { useState } from "react";
import { ScrollView, StyleSheet, View } from "react-native";
import { ResultRow } from "../components/food/ResultRow";

const food = {
  name: "식품 이름",
  category: "식품 카테고리",
  image: require("../../assets/result-row-walnuts.png"),
};

export default function ResultRowPreview() {
  const [normal, setNormal] = useState(false);
  const [selected, setSelected] = useState(true);
  const [stopped, setStopped] = useState(false);
  const [recall, setRecall] = useState(false);

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <View style={styles.examples}>
        <View style={styles.cell}>
          <ResultRow {...food} selected={normal} onSelectedChange={setNormal} />
        </View>
        <View style={styles.cell}>
          <ResultRow
            {...food}
            selected={selected}
            onSelectedChange={setSelected}
          />
        </View>
        <View style={styles.cell}>
          <ResultRow {...food} status="missing" />
        </View>
        <View style={styles.cell}>
          <ResultRow
            {...food}
            status="sale-stopped"
            selected={stopped}
            onSelectedChange={setStopped}
          />
        </View>
        <View style={styles.cell}>
          <ResultRow
            {...food}
            status="recall"
            selected={recall}
            onSelectedChange={setRecall}
          />
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { backgroundColor: "#FFF" },
  content: { alignItems: "center", padding: 20, paddingTop: 48 },
  examples: {
    width: "100%",
    maxWidth: 860,
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 30,
  },
  cell: { width: 380, maxWidth: "100%" },
});
