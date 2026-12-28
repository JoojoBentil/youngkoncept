export interface ProcessStep {
  number: string;
  title: string;
  summary: string;
  details: string;
  deliverable: string;
}

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: "01",
    title: "Initial Enquiry",
    summary:
      "Share your objectives, preferred dates, and the photography, videography, or graphic design services you require.",
    details:
      "Reach us via our quotation form, email, telephone, or WhatsApp. We review every enquiry carefully to understand your immediate needs and schedule an initial conversation.",
    deliverable: "Enquiry acknowledgement & initial response",
  },
  {
    number: "02",
    title: "Consultation & Requirements",
    summary:
      "We listen closely to define your audience, creative direction, technical specifications, and goals.",
    details:
      "During consultation — in person at our London studio, by telephone, or online — we clarify project scope, mood boards, locations, deliverables, and key milestones.",
    deliverable: "Confirmed creative & technical brief",
  },
  {
    number: "03",
    title: "Proposal & Quotation",
    summary:
      "Receive a clear, itemised quotation outlining scope, deliverables, and realistic timelines.",
    details:
      "We prepare a transparent proposal tailored to your exact brief with no hidden surprises, ensuring full alignment before production begins.",
    deliverable: "Written proposal & itemised quotation",
  },
  {
    number: "04",
    title: "Project Planning",
    summary:
      "Structured scheduling, art direction, pre-production logistics, and resource allocation.",
    details:
      "Once approved, we lock in shoot schedules, styling direction, design milestones, and communication checkpoints so every stage runs smoothly.",
    deliverable: "Production schedule & creative plan",
  },
  {
    number: "05",
    title: "Creative Production",
    summary:
      "Our photographers, filmmakers, and graphic designers bring your brief to life with craft and precision.",
    details:
      "Whether in studio, on location, or in the design suite, our team executes with technical rigour, intentional lighting, and creative care.",
    deliverable: "First proofs, edits, or design drafts",
  },
  {
    number: "06",
    title: "Quality Review",
    summary:
      "Thorough internal inspection and client review to verify accuracy, colour grading, and finish.",
    details:
      "Every deliverable undergoes careful review for visual consistency, tonal balance, typographic accuracy, and alignment with your brief before final sign-off.",
    deliverable: "Client-approved final master",
  },
  {
    number: "07",
    title: "Final Delivery",
    summary:
      "Punctual handover of high-resolution digital galleries, mastered video files, or finished design artwork.",
    details:
      "We deliver your completed assets in the exact formats agreed, along with ongoing support should your brand need future shoots or visual updates.",
    deliverable: "Completed project assets & post-delivery support",
  },
];

export const CORE_VALUES = [
  {
    number: "01",
    title: "TARGET",
    question:
      "Are you reaching the right influencers or audience in the right place with your message?",
    description:
      "We help you define your value proposition and direct your visual communications towards the customers, prospects, and audiences who matter most.",
  },
  {
    number: "02",
    title: "ENGAGE",
    question:
      "Are you capturing genuine attention through elevated photography, cinematic film, and refined graphic design?",
    description:
      "We craft crisp, focused visuals and editorial storytelling that earn lasting attention across every platform.",
  },
  {
    number: "03",
    title: "MEASURE",
    question:
      "Does your visual presentation strengthen credibility, audience engagement, and return on investment?",
    description:
      "Creative work should deliver tangible value. We focus on quality and consistency that elevate how your brand is perceived.",
  },
  {
    number: "04",
    title: "INTEGRATE",
    question:
      "Do your photography, videography, and graphic design work together as one coherent visual identity?",
    description:
      "By uniting visual production and design under one roof, we keep your brand consistent from first impression to lasting impact.",
  },
] as const;
