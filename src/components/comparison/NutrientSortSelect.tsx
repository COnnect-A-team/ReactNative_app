import {
  ComparisonSelect,
  type ComparisonSelectProps,
} from "./ComparisonSelect";

export function NutrientSortSelect<T extends string>(
  props: Omit<ComparisonSelectProps<T>, "label">,
) {
  return <ComparisonSelect {...props} label="영양소 정렬" />;
}
