import { useState } from "react";
import { ArrowLeft, Heart, RotateCcw } from "lucide-react";

import { Button } from "@/components/ui/button";
import { cafe, quizQuestions, recommendDrink, type QuizAnswers } from "@/data/cafe";
import { cn } from "@/lib/utils";
import { SectionHeading } from "./Decor";

export function Quiz({
  favourites,
  onToggleFavourite,
}: {
  favourites: string[];
  onToggleFavourite: (id: string) => void;
}) {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Partial<QuizAnswers>>({});

  const question = quizQuestions[step];
  const { mood, temp, sweetness, company } = answers;
  const result =
    !question && mood && temp && sweetness && company
      ? recommendDrink({ mood, temp, sweetness, company })
      : null;

  const restart = () => {
    setAnswers({});
    setStep(0);
  };

  return (
    <section id="quiz" className="bg-secondary/55 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Coffee Soulmate Quiz"
          title={
            <>
              Tell us your mood. <em>We'll find your match.</em>
            </>
          }
        >
          Four gentle questions, one perfect cup.
        </SectionHeading>

        <div className="mx-auto mt-14 max-w-3xl rounded-3xl border border-border bg-card p-6 shadow-soft sm:p-10">
          {question ? (
            <div>
              <div className="flex items-center justify-between gap-4">
                <p className="text-xs font-medium uppercase tracking-[0.3em] text-rose">
                  Question {step + 1} of {quizQuestions.length}
                </p>
                <div className="flex gap-1.5" aria-hidden>
                  {quizQuestions.map((q, i) => (
                    <span
                      key={q.key}
                      className={cn(
                        "h-1 w-8 rounded-full transition-colors duration-300",
                        i <= step ? "bg-rose" : "bg-border",
                      )}
                    />
                  ))}
                </div>
              </div>
              <h3 className="mt-6 text-2xl text-burgundy sm:text-3xl">{question.title}</h3>
              <div className="mt-8 grid gap-3 sm:grid-cols-2">
                {question.options.map((option) => (
                  <button
                    key={option.value}
                    type="button"
                    onClick={() => {
                      setAnswers((a) => ({ ...a, [question.key]: option.value }));
                      setStep((s) => s + 1);
                    }}
                    className="group rounded-2xl border border-border bg-background px-5 py-4 text-left transition-all duration-300 hover:-translate-y-0.5 hover:border-rose hover:shadow-soft focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <span className="block font-display text-xl text-burgundy">{option.label}</span>
                    <span className="mt-1 block text-sm text-muted-foreground">{option.hint}</span>
                  </button>
                ))}
              </div>
              {step > 0 ? (
                <button
                  type="button"
                  onClick={() => setStep((s) => s - 1)}
                  className="mt-8 inline-flex items-center gap-2 text-sm text-rose hover:text-burgundy"
                >
                  <ArrowLeft className="size-4" aria-hidden /> Previous question
                </button>
              ) : null}
            </div>
          ) : result ? (
            <div className="grid items-center gap-8 sm:grid-cols-[0.8fr_1fr]" aria-live="polite">
              <img
                src={result.image}
                alt={`${result.name}, ${result.base}`}
                width={816}
                height={816}
                loading="lazy"
                className="aspect-square w-full rounded-t-full object-cover shadow-romantic"
              />
              <div>
                <p className="text-xs font-medium uppercase tracking-[0.3em] text-rose">
                  Your coffee soulmate
                </p>
                <h3 className="mt-3 text-4xl text-burgundy">{result.name}</h3>
                <p className="mt-1 text-sm uppercase tracking-widest text-muted-foreground">
                  {result.base} · {cafe.currency}
                  {result.price}
                </p>
                <p className="mt-5 leading-relaxed text-muted-foreground">{result.description}</p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <Button
                    variant="burgundy"
                    size="pill"
                    onClick={() => onToggleFavourite(result.id)}
                    aria-pressed={favourites.includes(result.id)}
                  >
                    <Heart
                      className={cn(favourites.includes(result.id) && "fill-current")}
                      aria-hidden
                    />
                    {favourites.includes(result.id) ? "Saved to favourites" : "Save to favourites"}
                  </Button>
                  <Button variant="outlineBurgundy" size="pill" onClick={restart}>
                    <RotateCcw aria-hidden /> Retake the quiz
                  </Button>
                </div>
              </div>
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
