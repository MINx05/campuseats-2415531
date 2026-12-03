export function filterMenuByCategory(items, category) {
  if (category === "All") return items;
  return items.filter((item) => item.category === category);
}
