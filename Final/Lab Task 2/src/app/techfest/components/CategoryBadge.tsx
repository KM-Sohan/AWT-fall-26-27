import type { Category } from "../data";

const badgeColors: Record<Category, string> = {
  All: "bg-slate-100 text-slate-700",
  Coding: "bg-purple-100 text-purple-700",
  Workshop: "bg-teal-100 text-teal-700",
  Showcase: "bg-orange-100 text-orange-700",
};

export default function CategoryBadge({ category }: { category: Category }) {
  return (
    <span className={`rounded-full px-3 py-1 text-xs font-semibold ${badgeColors[category]}`}>
      {category}
    </span>
  );
}
