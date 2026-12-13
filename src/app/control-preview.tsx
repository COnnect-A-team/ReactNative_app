import { useState } from "react";
import { ScrollView, StyleSheet, View } from "react-native";
import { Checkbox } from "../components/control/Checkbox";
import { SortSelect, type SortOrder } from "../components/control/SortSelect";

const consentLabel = "[필수] 서비스 이용약관 동의";

export default function ControlPreview() {
  const [uncheckedExample, setUncheckedExample] = useState(false);
  const [checkedExample, setCheckedExample] = useState(true);
  const [closedSort, setClosedSort] = useState<SortOrder>("name");
  const [openSort, setOpenSort] = useState<SortOrder>("name");

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <View style={styles.examples}>
        <View style={styles.column}>
          <Checkbox
            label={consentLabel}
            checked={uncheckedExample}
            onChange={setUncheckedExample}
          />
          <Checkbox
            label={consentLabel}
            checked={checkedExample}
            onChange={setCheckedExample}
          />
        </View>
        <View style={styles.column}>
          <Checkbox
            label={consentLabel}
            checked={false}
            disabled
            onChange={setUncheckedExample}
          />
          <Checkbox
            label={consentLabel}
            checked
            disabled
            onChange={setCheckedExample}
          />
        </View>
      </View>
      <View style={styles.examples}>
        <SortSelect value={closedSort} onChange={setClosedSort} />
        <SortSelect value={openSort} onChange={setOpenSort} defaultExpanded />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { backgroundColor: "#FFF" },
  content: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    alignItems: "flex-start",
    padding: 24,
    gap: 40,
  },
  examples: {
    flexDirection: "row",
    flexWrap: "wrap",
    alignItems: "flex-start",
    maxWidth: "100%",
    gap: 24,
  },
  column: { width: 224, maxWidth: "100%", gap: 24 },
});
