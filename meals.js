/**
 * MEAL DATA
 */
const MEALS = [
  {
    id: "chicken-rice-salad",
    image: "https://images.unsplash.com/photo-1598514982205-f36b96d1e8d4?auto=format&fit=crop&w=800&q=80",
    name: { en: "Chicken, Rice & Salad", lt: "Vištiena, ryžiai ir salotos" },
    description: {
      en: "Classic.",
      lt: "Klasika.",
    },
    lidlCostEur: 2.25,
    baseCalories: 525,
    macros: { protein: 39, carbs: 68, fat: 9, fiber: 4 },
    ingredients: [
      { en: "Chicken breast", lt: "Vištienos krūtinėlė", amount: 150, unit: { en: "g", lt: "g" } },
      { en: "White rice (dry)", lt: "Baltieji ryžiai (sausi)", amount: 80, unit: { en: "g", lt: "g" } },
      { en: "Mixed salad leaves", lt: "Mišrios salotų lapai", amount: 60, unit: { en: "g", lt: "g" } },
      { en: "Tomato", lt: "Pomidoras", amount: 80, unit: { en: "g", lt: "g" } },
      { en: "Cucumber", lt: "Agurkas", amount: 60, unit: { en: "g", lt: "g" } },
      { en: "Olive oil", lt: "Alyvuogių aliejus", amount: 5, unit: { en: "ml", lt: "ml" } },
      { en: "Salt & pepper", lt: "Druska ir pipirai", amount: null, unit: { en: "to taste", lt: "pagal skonį" } },
    ],
    steps: {
      en: [
        "Cook rice according to the package instructions.",
        "Put salt and pepper on the chicken. Fry it in a pan until it's cooked inside.",
        "Cut up the tomato and cucumber. Mix them with the salad and olive oil.",
        "Put everything on a plate.",
      ],
      lt: [
        "Išvirkite ryžius pagal pakuotės instrukcijas.",
        "Uždėkite druskos ir pipirų ant vištienos. Kepkite keptuvėje, kol iškeps iš vidaus.",
        "Supjaustykite pomidorą ir agurką. Sumaišykite juos su salotomis ir alyvuogių aliejumi.",
        "Viską sudėkite į lėkštę.",
      ],
    },
  },
  {
    id: "chicken-pasta",
    image: "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?auto=format&fit=crop&w=800&q=80",
    name: { en: "Chicken Pasta", lt: "Makaronai su vištiena" },
    description: {
      en: "Takes a bit longer to make, but it's worth it.",
      lt: "Užtrunka šiek tiek ilgiau, bet verta.",
    },
    lidlCostEur: 1.85,
    baseCalories: 600,
    macros: { protein: 42, carbs: 75, fat: 12, fiber: 5 },
    ingredients: [
      { en: "Pasta (dry)", lt: "Makaronai (sausi)", amount: 100, unit: { en: "g", lt: "g" } },
      { en: "Chicken breast", lt: "Vištienos krūtinėlė", amount: 120, unit: { en: "g", lt: "g" } },
      { en: "Tomato sauce", lt: "Pomidorų padažas", amount: 100, unit: { en: "ml", lt: "ml" } },
      { en: "Grated cheese", lt: "Tarkuotas sūris", amount: 20, unit: { en: "g", lt: "g" } },
      { en: "Olive oil", lt: "Alyvuogių aliejus", amount: 5, unit: { en: "ml", lt: "ml" } },
      { en: "Salt & pepper", lt: "Druska ir pipirai", amount: null, unit: { en: "to taste", lt: "pagal skonį" } },
    ],
    steps: {
      en: [
        "Boil the pasta in a pot of water.",
        "Cut the chicken into small pieces and fry it in the oil.",
        "When the chicken is cooked, pour in the tomato sauce and warm it up.",
        "Mix the pasta with the sauce and put the cheese on top.",
      ],
      lt: [
        "Išvirkite makaronus puode su vandeniu.",
        "Supjaustykite vištieną mažais gabalėliais ir pakepinkite aliejuje.",
        "Kai vištiena iškeps, supilkite pomidorų padažą ir pašildykite.",
        "Sumaišykite makaronus su padažu ir užberkite sūrį ant viršaus.",
      ],
    },
  },
];
