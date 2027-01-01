export const contactTopics = [
  {
    value: "general",
    label: "General question",
    placeholder: "How can we help?",
  },
  {
    value: "card",
    label: "Collect Miles card",
    placeholder: "Ask us about the Collect Miles card",
  },
  {
    value: "careers",
    label: "Join our cabin crew",
    placeholder: "Tell us a little about your experience",
  },
  {
    value: "press",
    label: "Press & media",
    placeholder: "Tell us about your story or request",
  },
] as const;

export type ContactTopic = (typeof contactTopics)[number]["value"];

export const topicValues = contactTopics.map((topic) => topic.value) as [
  ContactTopic,
  ...ContactTopic[],
];

export function isContactTopic(value: string): value is ContactTopic {
  return topicValues.some((topic) => topic === value);
}
