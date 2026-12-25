import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { PageTitle } from "@/components/shell";
import { ARTICLES } from "@/lib/content";
import { useHair } from "@/lib/store";

export const Route = createFileRoute("/academia")({
  validateSearch: (search: Record<string, unknown>) => ({
    a: typeof search.a === "string" ? search.a : "",
  }),
  component: AcademyPage,
});

function AcademyPage() {
  const { a } = Route.useSearch();
  const article = ARTICLES.find((item) => item.slug === a);
  return article ? <Lesson slug={article.slug} /> : <Library />;
}

function Library() {
  const scores = useHair((s) => s.quizScores);
  const favorites = useHair((s) => s.favoriteArticles);
  return (
    <div>
      <PageTitle title="Academia" kicker="Peluquería" />
      <ul className="space-y-3">
        {ARTICLES.map((article) => {
          const score = scores[article.slug];
          return (
            <li key={article.slug} className="card overflow-hidden">
              <img src={article.image} alt="" className="h-36 w-full object-cover" />
              <div className="px-4 py-3">
                <p className="kicker">{article.category}</p>
                <h2 className="text-3xl">{article.title}</h2>
                <p className="muted mt-1 text-sm">{article.lede}</p>
                <p className="mt-2 text-sm">
                  {article.minutes} min
                  {score ? ` · quiz ${score.score}/${score.total}` : ""}
                  {favorites.includes(article.slug) ? " · en favoritos" : ""}
                </p>
                <Link to="/academia" search={{ a: article.slug }} className="btn btn-primary mt-3">
                  Leer
                </Link>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function Lesson({ slug }: { slug: string }) {
  const article = ARTICLES.find((item) => item.slug === slug)!;
  const favorite = useHair((s) => s.favoriteArticles.includes(slug));
  const toggle = useHair((s) => s.toggleArticle);
  const setQuiz = useHair((s) => s.setQuiz);
  const [answers, setAnswers] = useState<number[]>(() => article.quiz.map(() => -1));
  const [result, setResult] = useState<number | null>(null);

  function grade() {
    if (answers.some((n) => n < 0)) return;
    const score = answers.reduce((sum, value, index) => sum + (value === article.quiz[index]?.answer ? 1 : 0), 0);
    setResult(score);
    setQuiz(slug, score, article.quiz.length);
  }

  return (
    <div>
      <PageTitle title={article.title} kicker={article.category} />
      <img src={article.image} alt="" className="mb-4 h-56 w-full rounded-3xl object-cover" />
      <p className="text-lg">{article.lede}</p>
      <button className="btn mt-3" onClick={() => toggle(slug)}>
        {favorite ? "Quitar de favoritos" : "Guardar en favoritos"}
      </button>
      {article.sections.map((section) => (
        <section key={section.h} className="prose-block mt-5">
          <h2 className="text-3xl">{section.h}</h2>
          {section.paragraphs.map((paragraph) => (
            <p key={paragraph} className="mt-2">
              {paragraph}
            </p>
          ))}
        </section>
      ))}
      <section className="card mt-6 px-4 py-4">
        <h2 className="text-3xl">Quiz</h2>
        {article.quiz.map((item, index) => (
          <fieldset key={item.q} className="mt-4">
            <legend className="font-medium">{item.q}</legend>
            <div className="mt-2 flex flex-col gap-2">
              {item.options.map((option, optionIndex) => (
                <button
                  key={option}
                  className="chip text-left"
                  data-on={answers[index] === optionIndex}
                  onClick={() =>
                    setAnswers((current) => current.map((value, i) => (i === index ? optionIndex : value)))
                  }
                >
                  {option}
                </button>
              ))}
            </div>
            {result !== null ? <p className="muted mt-2 text-sm">{item.why}</p> : null}
          </fieldset>
        ))}
        <button className="btn btn-primary mt-4" onClick={grade} disabled={answers.some((n) => n < 0)}>
          Corregir
        </button>
        {result !== null ? (
          <p className="mt-3">
            {result} de {article.quiz.length}. Se guarda en tu perfil.
          </p>
        ) : null}
      </section>
      <Link to="/academia" search={{ a: "" }} className="btn mt-4">
        Volver a la academia
      </Link>
    </div>
  );
}
