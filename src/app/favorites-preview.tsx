import { useState } from "react";
import { Modal, Pressable, StyleSheet, Text, View } from "react-native";
import { FoodRow } from "../components/favorites/FoodRow";

const productImage = require("../../assets/seoul-milk.png");
const name = "서울우유";
const savedDateLabel = "11월 9일";

export default function FavoritesPreview() {
  const [saved, setSaved] = useState(true);
  const [unsaved, setUnsaved] = useState(false);
  const [details, setDetails] = useState(false);

  return (
    <View style={styles.screen}>
      <View style={styles.examples}>
        <FoodRow
          name={name}
          image={productImage}
          savedDateLabel={savedDateLabel}
          favorite={saved}
          onFavoriteChange={setSaved}
          onDetails={() => setDetails(true)}
        />
        <FoodRow
          name={name}
          image={productImage}
          savedDateLabel={savedDateLabel}
          favorite={unsaved}
          onFavoriteChange={setUnsaved}
          onDetails={() => setDetails(true)}
        />
      </View>
      <Modal
        visible={details}
        transparent
        animationType="fade"
        onRequestClose={() => setDetails(false)}
      >
        <View style={styles.backdrop}>
          <View style={styles.panel}>
            <Text accessibilityRole="header" style={styles.name}>
              {name}
            </Text>
            <Text>{savedDateLabel} 저장</Text>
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
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    alignItems: "center",
    backgroundColor: "#FFF",
    paddingHorizontal: 20,
    paddingTop: 90,
  },
  examples: { width: "100%", maxWidth: 450, gap: 70 },
  backdrop: {
    flex: 1,
    backgroundColor: "#0005",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  panel: {
    width: "100%",
    maxWidth: 320,
    padding: 20,
    borderRadius: 12,
    backgroundColor: "#FFF",
    gap: 8,
  },
  name: { fontSize: 20, fontWeight: "600" },
  close: { minHeight: 44, justifyContent: "center", alignSelf: "flex-start" },
});
