/** Teaching method steps. */
export const METHOD_STEPS = [
  {
    id: "concept",
    n: "01",
    title: "Concept first",
    body: "Students meet the idea first: revelation, community, belief, practice. Examination wording comes after.",
    illustration: "idea-link" as const,
  },
  {
    id: "sources",
    n: "02",
    title: "Source analysis",
    body: "Passages, ahadith, and historical episodes are read for meaning and context, not harvested as quotations.",
    illustration: "source" as const,
  },
  {
    id: "writing",
    n: "03",
    title: "Structured writing",
    body: "Answers are built: relevant knowledge, evidence, explanation, then a coherent close.",
    illustration: "scaffold" as const,
  },
  {
    id: "practice",
    n: "04",
    title: "Examination preparation",
    body: "Timed practice comes after understanding, with written work every week until exam day.",
    illustration: "timer" as const,
  },
] as const;
