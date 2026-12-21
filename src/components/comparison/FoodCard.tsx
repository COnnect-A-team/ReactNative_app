import {
  Image,
  StyleSheet,
  Text,
  View,
  type ImageSourcePropType,
} from "react-native";
import Svg, { Path } from "react-native-svg";
import { FoodThumbnail } from "./FoodThumbnail";

export function FoodCard({
  name,
  image,
  highlighted = false,
}: {
  name: string;
  image?: ImageSourcePropType;
  highlighted?: boolean;
}) {
  return (
    <View
      accessible
      accessibilityLabel={highlighted ? `${name}, 추천` : name}
      style={[styles.card, highlighted && styles.highlighted]}
    >
      {highlighted && (
        <View style={styles.badge}>
          <Svg width={12} height={12} viewBox="0 0 24 24">
            <Path
              fill="#FFF"
              d="M2 10h4v12H2zm6 12V10l5-8a3 3 0 0 1 2 3l-1 5h6a2 2 0 0 1 2 3l-3 8a2 2 0 0 1-2 1z"
            />
          </Svg>
        </View>
      )}
      {image ? (
        <Image
          accessible={false}
          source={image}
          resizeMode="contain"
          style={styles.image}
        />
      ) : (
        <FoodThumbnail size={60} />
      )}
      <Text numberOfLines={2} style={styles.name}>
        {name}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    width: 110,
    flexShrink: 1,
    minHeight: 140,
    borderWidth: 2,
    borderColor: "transparent",
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "flex-end",
    gap: 20,
    paddingVertical: 8,
    paddingHorizontal: 2,
    paddingTop: 26,
  },
  highlighted: { borderColor: "#94C443" },
  badge: {
    position: "absolute",
    top: 4,
    right: 4,
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: "#94C443",
    alignItems: "center",
    justifyContent: "center",
  },
  image: { width: 60, height: 60 },
  name: { color: "#19211C", textAlign: "center", fontSize: 15 },
});
