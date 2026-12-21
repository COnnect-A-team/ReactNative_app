import { useState } from "react";
import {
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { TextField } from "../components/form/TextField";
import { RecentFoodRow } from "../components/home/RecentFoodRow";

const field = { label: "그룹 이름", placeholder: "예: 시리얼 영양 비교" };
const food = {
  name: "서울 우유",
  viewedDateLabel: "11월 9일",
  image: require("../../assets/seoul-milk.png"),
};

export default function FormHomePreview() {
  const [details, setDetails] = useState(false);

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <View style={styles.board}>
        <View style={styles.fields}>
          <View style={styles.cell}>
            <TextField {...field} />
          </View>
          <View style={styles.cell}>
            <TextField {...field} showFocusStyle />
          </View>
          <View style={styles.cell}>
            <TextField {...field} error="입력한 값을 다시 확인해 주세요" />
          </View>
          <View style={styles.cell}>
            <TextField {...field} disabled />
          </View>
        </View>
        <View style={styles.recent}>
          <RecentFoodRow {...food} onPress={() => setDetails(true)} />
          <View style={styles.pressedExample}>
            <RecentFoodRow {...food} onPress={() => setDetails(true)} />
          </View>
        </View>
      </View>
      <Modal
        transparent
        visible={details}
        onRequestClose={() => setDetails(false)}
      >
        <View style={styles.backdrop}>
          <View style={styles.panel}>
            <Text accessibilityRole="header" style={styles.title}>
              {food.name}
            </Text>
            <Text>{food.viewedDateLabel} 조회</Text>
            <Pressable
              accessibilityRole="button"
              onPress={() => setDetails(false)}
              style={styles.close}
            >
              <Text>닫기</Text>
            </Pressable>
          </View>
        </View>
      </Modal>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { backgroundColor: "#FFF" },
  content: {
    alignItems: "center",
    paddingHorizontal: "3%",
    paddingBottom: 96,
    paddingTop: 40,
  },
  board: { width: "100%", maxWidth: 1036 },
  fields: {
    marginHorizontal: "2.8%",
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    rowGap: 110,
  },
  cell: { width: "47%", maxWidth: 424, minWidth: 132 },
  recent: {
    marginLeft: "2.8%",
    marginTop: 96,
    width: "92%",
    maxWidth: 439,
    gap: 64,
  },
  pressedExample: { backgroundColor: "#F6F6F6", borderRadius: 16 },
  backdrop: {
    flex: 1,
    backgroundColor: "#0005",
    padding: 20,
    justifyContent: "center",
    alignItems: "center",
  },
  panel: {
    width: "100%",
    maxWidth: 320,
    padding: 20,
    borderRadius: 12,
    gap: 8,
    backgroundColor: "#FFF",
  },
  title: { fontSize: 18, fontWeight: "600" },
  close: { minHeight: 44, justifyContent: "center" },
});
