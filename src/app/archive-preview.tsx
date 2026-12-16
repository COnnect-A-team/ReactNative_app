import { useState } from "react";
import { ScrollView, StyleSheet, View } from "react-native";
import { ArchiveTabs, type ArchiveTab } from "../components/tabs/ArchiveTabs";

function ArchiveExample({ initial }: { initial: ArchiveTab }) {
  const [tab, setTab] = useState(initial);
  return <ArchiveTabs value={tab} onChange={setTab} />;
}

export default function ArchivePreview() {
  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <View style={styles.board}>
        <ArchiveExample initial="recent" />
        <ArchiveExample initial="favorites" />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { backgroundColor: "#FFF" },
  content: {
    alignItems: "center",
    padding: 24,
    paddingTop: 40,
    paddingBottom: 64,
  },
  board: { width: "100%", maxWidth: 462, gap: 65 },
});
