import type { FaqGroup } from '../types/faq';

export const faqPageGroups: FaqGroup[] = [
  {
    heading: 'Everything You Need To Know',
    index: 1,
    items: [
      {
        question: 'What Industries Do You Work With?',
        answer:
          'Absolutely. We can tailor our services and deliverables to match your specific needs, goals, timeline, and budget, creating a package that fits your project perfectly.',
        titleBreak: true,
      },
      {
        question: 'Can I request a custom package?',
        answer:
          'We keep you involved at key stages, sharing progress, gathering feedback, and making sure the creative direction stays aligned with your goals, expectations, and overall vision.',
      },
      {
        question: 'Do you work with clients remotely?',
        answer:
          'Yes, we work with clients remotely through clear communication, regular updates, and collaborative tools, making it easy to stay connected throughout every stage of the project.',
      },
      {
        question: 'Do you offer ongoing creative support?',
        answer:
          'Yes, we can provide ongoing creative support after launch, helping with updates, new content, design improvements, and additional creative needs as your business continues to grow.',
      },
      {
        question: 'Can you help with strategy as well as design?',
        answer:
          'Absolutely. We combine creative thinking with strategic insights to build solutions that not only look great but also support your brand, audience, and long-term business goals.',
      },
    ],
  },
  {
    heading: 'Answers That Matter',
    index: 2,
    items: [
      {
        question: 'What kind of clients do you work with?',
        answer:
          'We work with ambitious businesses, growing brands, and creative teams looking for thoughtful design solutions that communicate their ideas clearly and create meaningful experiences for their audiences.',
      },
      {
        question: 'What services do you offer?',
        answer:
          "Our services cover strategy, branding, digital design, creative direction, and visual experiences, providing flexible solutions tailored to each project's unique goals, audience, and requirements.",
      },
      {
        question: 'How do you approach each project?',
        answer:
          'We start by understanding your goals, audience, and challenges before developing a clear creative direction, refining ideas through collaboration, and delivering a thoughtful, purposeful final solution.',
      },
      {
        question: 'How long does a project usually take?',
        answer:
          'Project timelines vary depending on the scope and complexity, but we establish clear milestones from the beginning to keep the process organized, transparent, and moving forward efficiently.',
      },
    ],
  },
];
