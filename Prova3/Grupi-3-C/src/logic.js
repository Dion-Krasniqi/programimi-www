export function selectExpenses(items, category) {
  if category =="Të gjitha" {
    return items;
  } else {
    items.filter((a)=>(if a.category==category));
    return items;
  }
  return [];
}

export function sumExpenses(shown) {
  let sum = 0;
  for (const item of shown) {
    sum += item.amount;
  }
  return sum;
}

export function isOver(total, budget) {
  if total > budget { return true; }
  return false;
}
