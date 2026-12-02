import { describe, expect, it } from "vitest";

import { menu, quizQuestions, recommendDrink, type QuizAnswers } from "@/data/cafe";

describe("Coffee Soulmate Quiz", () => {
  it("always recommends a coffee that suits the chosen mood", () => {
    const [moods, companies, temps, sweetnesses] = quizQuestions;
    for (const mood of moods.options)
      for (const company of companies.options)
        for (const temp of temps.options)
          for (const sweetness of sweetnesses.options) {
            const answers: QuizAnswers = {
              mood: mood.value,
              company: company.value,
              temp: temp.value,
              sweetness: sweetness.value,
            };
            expect(recommendDrink(answers).moods).toContain(mood.value);
          }
  });

  it("uses the other answers to choose between coffees for the same mood", () => {
    const bold = { mood: "bold", company: "solo", sweetness: "low" } as const;
    expect(recommendDrink({ ...bold, temp: "hot" }).id).toBe("love-at-first-sip");
    expect(recommendDrink({ ...bold, temp: "iced" }).id).toBe("secret-admirer");
  });

  it("recommends a coffee from the menu", () => {
    const pick = recommendDrink({
      mood: "romantic",
      company: "couple",
      temp: "hot",
      sweetness: "medium",
    });
    expect(menu).toContain(pick);
    expect(pick.id).toBe("first-blush");
  });
});
