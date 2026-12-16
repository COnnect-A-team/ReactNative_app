import { Pressable, StyleSheet, Text, View } from "react-native";
import Svg, { Path } from "react-native-svg";

const tabs = [
  { value: "recent", label: "최근 비교" },
  { value: "favorites", label: "즐겨찾기" },
] as const;

export type ArchiveTab = (typeof tabs)[number]["value"];

type ArchiveTabsProps = {
  value: ArchiveTab;
  onChange: (tab: ArchiveTab) => void;
};

export function ArchiveTabs({ value, onChange }: ArchiveTabsProps) {
  return (
    <View
      accessibilityRole="tablist"
      accessibilityLabel="보관함"
      style={styles.tabs}
    >
      {tabs.map((tab) => {
        const selected = value === tab.value;
        return (
          <Pressable
            key={tab.value}
            accessibilityRole="tab"
            accessibilityState={{ selected }}
            aria-selected={selected}
            onPress={() => onChange(tab.value)}
            style={[styles.tab, selected && styles.selectedTab]}
          >
            <Text style={[styles.label, selected && styles.selectedLabel]}>
              {tab.label}
            </Text>
            {tab.value === "favorites" && (
              <Svg width={21} height={21} viewBox="0 0 24 24" aria-hidden>
                <Path
                  d="M12 21 3.7 13.1A5.7 5.7 0 0 1 12 5.3a5.7 5.7 0 0 1 8.3 7.8Z"
                  stroke={selected ? "#EA332D" : "#78827A"}
                  fill={selected ? "#EA332D" : "none"}
                  strokeWidth={1.8}
                  strokeLinejoin="round"
                />
              </Svg>
            )}
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  tabs: { flexDirection: "row", gap: "7.35%" },
  tab: {
    flex: 1,
    minHeight: 64,
    paddingHorizontal: 4,
    paddingVertical: 12,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 12,
    borderBottomWidth: 4,
    borderBottomColor: "transparent",
  },
  selectedTab: { borderBottomColor: "#94C443" },
  label: { color: "#78827A", fontSize: 19 },
  selectedLabel: { color: "#39782C", fontWeight: "600" },
});
