import { ScrollView, Text, View } from "react-native";
import { GroupCard } from "../components/GroupCard";

const sample = {
  title: "우유 종류 비교",
  foodCount: 3,
  updatedLabel: "최근 수정",
  thumbnails: [{ id: "milk-1" }, { id: "milk-2" }, { id: "milk-3" }],
};

export default function GroupCardPreview() {
  return (
    <ScrollView
      style={{ backgroundColor: "#FFFFFF" }}
      contentContainerStyle={{ padding: 24, alignItems: "center" }}
    >
      <View style={{ width: "100%", maxWidth: 360, gap: 12 }}>
        <Text accessibilityRole="header">Full</Text>
        <GroupCard
          {...sample}
          variant="full"
          onMenu={() => {}}
          onCompare={() => {}}
        />
        <Text accessibilityRole="header">Compact</Text>
        <GroupCard
          {...sample}
          variant="compact"
          onOpen={() => {}}
          onCompare={() => {}}
        />
      </View>
    </ScrollView>
  );
}
