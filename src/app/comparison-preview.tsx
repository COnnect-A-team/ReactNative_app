import { useState } from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { AiRecommended } from "../components/comparison/AiRecommended";
import { BasisSelect } from "../components/comparison/BasisSelect";
import { ChartCard } from "../components/comparison/ChartCard";
import { FoodCard } from "../components/comparison/FoodCard";
import { FoodRow } from "../components/comparison/FoodRow";
import { NutrientSortSelect } from "../components/comparison/NutrientSortSelect";
import { TableRow } from "../components/comparison/TableRow";

const foods = [
  { id: "low-fat", name: "저지방 서울우유", protein: 3.5, fat: 1.2 },
  { id: "yonsei", name: "연세우유", protein: 3.2, fat: 3.6 },
  { id: "seoul", name: "서울우유", protein: 3, fat: null },
];

type Nutrient = "protein" | "fat";
const basis = "100 mL";
const names = { protein: "단백질", fat: "지방" };

const examples = foods.map(({ id, name, protein }) => ({
  id,
  name,
  value: protein,
}));

function ComponentExamples() {
  const [expanded, setExpanded] = useState(false);
  return (
    <View style={styles.gallery}>
      <View style={styles.basisGroup}>
        <View style={styles.states}>
          <BasisSelect
            basis={basis}
            expanded={expanded}
            onPress={() => setExpanded(!expanded)}
          />
          <BasisSelect
            basis={basis}
            expanded={!expanded}
            onPress={() => setExpanded(!expanded)}
          />
        </View>
      </View>
      <View style={styles.chartGroup}>
        <View style={styles.charts}>
          {[false, true].map((missing) => (
            <View key={String(missing)} style={styles.exampleCard}>
              <ChartCard
                nutrient="단백질"
                unit="g"
                basis={basis}
                entries={examples.map((entry) => ({
                  ...entry,
                  missing: missing && entry.id === "seoul",
                }))}
              />
            </View>
          ))}
        </View>
      </View>
    </View>
  );
}

export default function ComparisonPreview() {
  const [order, setOrder] = useState<"desc" | "asc">("desc");
  const [selected, setSelected] = useState(foods.map(({ id }) => id));

  const sortedFoods = foods
    .filter(({ id }) => selected.includes(id))
    .sort((a, b) =>
      order === "desc" ? b.protein - a.protein : a.protein - b.protein,
    );

  const showComparison = selected.length > 0;

  function valuesFor(key: Nutrient) {
    return sortedFoods.map((food) => ({
      id: food.id,
      name: food.name,
      value: food[key],
    }));
  }

  const values = { protein: valuesFor("protein"), fat: valuesFor("fat") };
  // The sample uses protein as its recommendation criterion, regardless of sorting.
  const recommended =
    values.protein.length > 1
      ? values.protein.reduce((best, food) =>
          (food.value ?? -1) > (best.value ?? -1) ? food : best,
        )
      : undefined;

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <ComponentExamples />
      <View style={styles.preview}>
        <View style={styles.row}>
          <NutrientSortSelect
            value={order}
            onChange={setOrder}
            options={[
              { value: "desc", label: "단백질 높은 순" },
              { value: "asc", label: "단백질 낮은 순" },
            ]}
          />
        </View>

        {showComparison ? (
          <>
            <View style={styles.cards}>
              {sortedFoods.map(({ id, name }) => (
                <FoodCard
                  key={id}
                  name={name}
                  highlighted={id === recommended?.id}
                />
              ))}
            </View>
            {recommended?.value != null && (
              <AiRecommended
                explanation={`샘플에서 ${recommended.name}의 단백질 함량이 가장 높아요.\n${basis} 기준으로 단백질은 ${recommended.value.toFixed(1)} g이에요.`}
              />
            )}
            <ChartCard
              nutrient={names.protein}
              unit="g"
              basis={basis}
              entries={values.protein}
            />
            <View>
              {(["protein", "fat"] as const).map((key) => (
                <TableRow
                  key={key}
                  nutrient={names[key]}
                  unit={`g / ${basis}`}
                  values={values[key]}
                  highlightedId={
                    key === "protein" ? recommended?.id : undefined
                  }
                />
              ))}
            </View>
          </>
        ) : (
          <Text style={styles.empty}>
            비교할 식품을 아래에서 선택해 주세요.
          </Text>
        )}
        <View>
          <Text accessibilityRole="header" style={styles.heading}>
            식품 선택
          </Text>
          {foods.map(({ id, name }) => (
            <FoodRow
              key={id}
              name={name}
              details="200 mL · 유제품"
              mode="select"
              selected={selected.includes(id)}
              onSelect={() =>
                setSelected((ids) =>
                  ids.includes(id)
                    ? ids.filter((item) => item !== id)
                    : [...ids, id],
                )
              }
            />
          ))}
        </View>
        {showComparison && (
          <View>
            <Text accessibilityRole="header" style={styles.heading}>
              비교 중인 식품
            </Text>
            {sortedFoods.map(({ id, name }) => (
              <FoodRow
                key={id}
                name={name}
                details="200 mL · 유제품"
                mode="remove"
                onRemove={() =>
                  setSelected((ids) => ids.filter((item) => item !== id))
                }
              />
            ))}
          </View>
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { backgroundColor: "#FFFFFF" },
  content: {
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 48,
    gap: 80,
  },
  gallery: {
    width: "100%",
    maxWidth: 1180,
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    gap: 32,
  },
  basisGroup: { width: 220, maxWidth: "100%" },
  states: { alignItems: "center", gap: 64 },
  chartGroup: { flexGrow: 1, flexBasis: 520, maxWidth: "100%" },
  charts: { flexDirection: "row", flexWrap: "wrap", gap: 24 },
  exampleCard: { flexGrow: 1, flexBasis: 240, maxWidth: "100%" },
  preview: { width: "100%", maxWidth: 362, gap: 20 },
  empty: { color: "#69756C", textAlign: "center", paddingVertical: 24 },
  heading: {
    fontSize: 16,
    fontWeight: "600",
    color: "#19211C",
    marginBottom: 8,
  },
  cards: { flexDirection: "row", justifyContent: "space-evenly", gap: 8 },
  row: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "flex-start",
    gap: 8,
  },
});
