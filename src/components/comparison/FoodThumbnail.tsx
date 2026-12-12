import {
  Image,
  StyleSheet,
  View,
  type ImageSourcePropType,
} from "react-native";

export function FoodThumbnail({
  source,
  size,
}: {
  source?: ImageSourcePropType;
  size: number;
}) {
  return (
    <View
      accessible={false}
      style={[styles.frame, { width: size, height: size }]}
    >
      {source ? (
        <Image
          accessible={false}
          source={source}
          resizeMode="contain"
          style={styles.image}
        />
      ) : (
        <View style={styles.carton}>
          <View style={styles.stripe} />
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  frame: {
    backgroundColor: "#F6F6F6",
    borderColor: "#E0E9DC",
    borderWidth: 1,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
  },
  image: { width: "100%", height: "100%" },
  carton: {
    width: "38%",
    height: "60%",
    borderRadius: 4,
    borderWidth: 1,
    borderColor: "#E0E9DC",
    borderTopWidth: 5,
    borderTopColor: "#94C443",
    backgroundColor: "#FFF",
    alignItems: "center",
    justifyContent: "center",
  },
  stripe: { width: "60%", height: 2, backgroundColor: "#3D792E" },
});
