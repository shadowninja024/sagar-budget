const keywords: Record<string, string[]> = {
  Taxi: ['taxi', 'cab', 'uber', 'ola', 'rapido', 'auto'],
  'Dining Out': ['lunch', 'dinner', 'breakfast', 'restaurant', 'cafe', 'swiggy', 'zomato'],
  Groceries: ['grocery', 'groceries', 'vegetables', 'milk', 'blinkit', 'zepto'],
  'Gas/Fuel': ['petrol', 'diesel', 'fuel'],
  'Bus/Train': ['bus', 'train', 'metro'],
  Movies: ['movie', 'cinema'],
  Rent: ['rent'],
  Electricity: ['electricity', 'current'],
  'TV/Phone/Internet': ['wifi', 'internet', 'recharge', 'phone'],
}

export function guessCategory(title: string) {
  const words = title.toLowerCase().split(/\W+/)
  return Object.keys(keywords).find((name) =>
    keywords[name].some((k) => words.includes(k)),
  )
}
