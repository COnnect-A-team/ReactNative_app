import { useState } from "react";
import { Image, StyleSheet, View, type ImageSourcePropType } from "react-native";

const sizes = { small: 48, large: 64 };

type FoodThumbnailProps = {
  size?: keyof typeof sizes;
  source?: ImageSourcePropType;
  accessibilityLabel?: string;
};

export function FoodThumbnail({
  size = "small",
  source,
  accessibilityLabel,
}: FoodThumbnailProps) {
  const [failedSource, setFailedSource] = useState<ImageSourcePropType>();
  const dimension = sizes[size];
  const showImage = source !== undefined && source !== failedSource;

  return (
    <View
      accessible={Boolean(accessibilityLabel)}
      accessibilityRole={accessibilityLabel ? "image" : undefined}
      accessibilityLabel={accessibilityLabel}
      style={[styles.frame, { width: dimension, height: dimension }]}
    >
      {showImage ? (
        <Image
          source={source}
          resizeMode="cover"
          onError={() => setFailedSource(source)}
          style={styles.image}
        />
      ) : (
        <View
          style={[
            styles.package,
            { width: dimension * 0.35, height: dimension * 0.58 },
          ]}
        >
          <View style={styles.cap} />
          <View style={styles.stripe} />
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  frame: {
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#E2EAE1",
    backgroundColor: "#F6F6F6",
  },
  image: { width: "100%", height: "100%" },
  package: {
    alignItems: "center",
    overflow: "hidden",
    borderRadius: 4,
    borderWidth: 1,
    borderColor: "#E2EAE1",
    backgroundColor: "#FFF",
    transform: [{ translateY: 3 }],
  },
  cap: { width: "100%", height: "20%", backgroundColor: "#94C443" },
  stripe: {
    width: "58%",
    height: "8%",
    marginTop: "50%",
    backgroundColor: "#39782C",
  },
});
