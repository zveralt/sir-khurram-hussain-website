/**
 * Demonstration of a structured Islamiyat response.
 * Educational orientation only — not a mark scheme, guaranteed grade, or examiner script.
 */
export const ANSWER_STAGES = [
  {
    id: "question",
    n: "01",
    title: "Understand the question",
    body: "Separate command words from content. ‘Explain the importance of…’ asks for meaning and consequence, not a list of facts.",
    example:
      "Example prompt: ‘Explain why the Qur’an is important in the lives of Muslims.’ The task is significance, not a biography of revelation.",
  },
  {
    id: "knowledge",
    n: "02",
    title: "Identify relevant knowledge",
    body: "Select the smallest set of accurate points that actually answer the prompt from the Qur’an, seerah, or hadith as the question requires.",
    example:
      "Relevant knowledge here includes revelation, recitation and law, and how Muslims turn to the Qur’an for belief and practice. Extra narrative that does not serve ‘importance’ is left out.",
  },
  {
    id: "evidence",
    n: "03",
    title: "Select supporting evidence",
    body: "Evidence is a precise reference or short illustration, not a long quotation used as filler.",
    example:
      "A student might note that the Qur’an is regarded as the final revealed book, and that daily prayer and legal reasoning are organised around it.",
  },
  {
    id: "explain",
    n: "04",
    title: "Explain its significance",
    body: "Connect evidence back to the question. ‘This shows…’ is the habit: why the fact matters for the prompt.",
    example:
      "Because the Qur’an is treated as divine guidance, it shapes worship, ethics, and community life. That is the ‘importance’, not merely that the book exists.",
  },
  {
    id: "compose",
    n: "05",
    title: "Construct a coherent response",
    body: "Write in a clear sequence. Composition and timing are practised together, so the shape holds on exam day.",
    example:
      "A short shape: an opening claim, two developed points with explanation, then a brief close.",
  },
] as const;
