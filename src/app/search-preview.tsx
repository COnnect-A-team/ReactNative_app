import { useState, type ComponentProps } from "react";
import { ScrollView, StyleSheet, View } from "react-native";
import { SearchField } from "../components/search/SearchField";

type ExampleProps = Pick<
  ComponentProps<typeof SearchField>,
  "showFocusStyle" | "loading" | "disabled"
> & {
  initialValue?: string;
};

function Example({ initialValue = "", ...props }: ExampleProps) {
  const [value, setValue] = useState(initialValue);
  return (
    <View style={styles.cell}>
      <SearchField {...props} value={value} onChangeText={setValue} />
    </View>
  );
}

export default function SearchPreview() {
  return (
    <ScrollView
      horizontal
      style={styles.screen}
      contentContainerStyle={styles.content}
    >
      <View style={styles.grid}>
        <Example />
        <Example showFocusStyle />
        <Example initialValue="서울우유" />
        <Example loading />
        <Example disabled />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { backgroundColor: "#FFF" },
  content: { paddingHorizontal: 32, paddingVertical: 64 },
  grid: {
    width: 1176,
    flexDirection: "row",
    flexWrap: "wrap",
    alignContent: "flex-start",
    columnGap: 84,
    rowGap: 66,
  },
  cell: { width: 336 },
});
