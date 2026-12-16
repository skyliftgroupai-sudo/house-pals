/**
 * Company facts for machine-readable files (llms-full.txt) and the founder's structured data.
 * Every sentence is already printed on the page named in `path`; tests/site.test.mjs fails if one stops matching.
 * When the wording on one of those pages changes, change it here too.
 */
export const companyPages = [
  {
    path: "/about/",
    parts: [
      { h: "Thirty Years on the Peninsula", text: [
        "Vickie Vasiloudis started House Pals in 1994. Today we clean homes, apartment buildings, HOA common areas, offices, clinics and schools in San Bruno, Millbrae, Daly City, South San Francisco and San Francisco.",
        "Every job starts with a free consultation. We find out what you need, agree on the list and give you a price. From then on you deal with a local office, not a call center.",
      ] },
      { h: "How We Work", text: [
        "We don’t arrive with a package. We ask how you use the space and write the list from your answers.",
        "Every cleaner is vetted and trained. We can’t promise the same person every time, but we try to keep faces familiar.",
        "If an eco-friendly product will do the job, it’s our first choice. When it won’t, we’ll tell you.",
        "Vickie runs the company. If something isn’t right, you can speak to the person in charge.",
      ] },
    ],
  },
  {
    path: "/about/our-founder/",
    parts: [
      { h: "It Started in Millbrae", text: ["When she was young, Vickie cleaned her family’s home in Millbrae. Plenty of people would call that a chore. She enjoyed it enough to make a living from it."] },
      { h: "What She Does Today", text: ["Vickie owns and runs House Pals. Customers mention her by name in their reviews, and some describe her coming out to see the job and give the estimate."] },
    ],
  },
  {
    path: "/request-a-quote/",
    parts: [{ h: "What happens next", text: [
      "We read your request and call or email you.",
      "We go over the details, and look at the space if the job calls for it.",
      "You get a price. Say yes and we’ll agree on a date. Say no and that’s fine too.",
    ] }],
  },
  {
    path: "/cleaning-for-a-reason/",
    parts: [
      { h: "What Is Cleaning for a Reason?", text: [
        "Cleaning for a Reason was founded in 2006. It works with professional cleaning companies across the United States and Canada, who donate their time to clean the homes of cancer patients.",
        "The organization handles applications and matches each patient with a participating company nearby. House Pals is one of those companies on the Peninsula.",
      ] },
      { h: "How to Apply for a Free Cleaning", text: ["Applications go through Cleaning for a Reason, not through House Pals. Use the form on their website."] },
    ],
  },
] as const;

export const founderBio = "Vickie Vasiloudis learned to clean at her family’s home in Millbrae. It turned out she loved it. In 1994 she made it her business, and she has run House Pals ever since.";
