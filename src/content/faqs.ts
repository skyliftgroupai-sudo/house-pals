import type { Faq } from "./types";

export const homeFaqs: Faq[] = [
  { q: "How much does house cleaning cost?", a: "It depends on the size of your home, its condition and how often you want us. We don’t publish flat rates because homes vary so much. The consultation and quote are free, and you’ll have a price before any work begins." },
  { q: "What does a standard cleaning include?", a: "Kitchen counters, sink and stovetop, bathrooms, dusting, mirrors, and vacuumed and mopped floors throughout. The [house cleaning page](/services/house-cleaning/) has the room-by-room list." },
  { q: "How is a deep cleaning different?", a: "It adds detailed hand work on baseboards, grout, cabinet fronts, trim and other places where dirt builds up. It’s a good first visit if it has been a few months." },
  { q: "Does House Pals offer recurring cleaning?", a: "Yes. Choose weekly, every two weeks or monthly. One-time cleanings are available too." },
  { q: "Does House Pals use eco-friendly cleaning products?", a: "Yes. When there’s an eco-friendly alternative to an everyday product, it’s our first choice. A few tough jobs can call for something stronger." },
  { q: "Do you work with property managers and HOAs?", a: "Yes. We clean common areas, laundry rooms, garages and vacant units, and handle small tasks such as light bulbs, graffiti removal and touch-up painting. See [property management cleaning](/services/property-management-cleaning/)." },
  { q: "Which cities does House Pals serve?", a: "San Bruno, San Francisco, South San Francisco, Daly City and Millbrae." },
  { q: "How do I schedule a cleaning?", a: "Call (415) 922-4333, Monday to Friday from 9 am to 5 pm, or [send a quote request](/request-a-quote/). We’ll talk through what you need and agree on a date." },
];

export const faqGroups: { h2: string; id: string; items: Faq[] }[] = [
  {
    h2: "Pricing and Quotes",
    id: "pricing",
    items: [
      homeFaqs[0],
      { q: "Is the consultation free?", a: "Yes. It’s free and there’s no obligation. We use it to understand the space, go over what you want done and give you a price." },
      { q: "Why don’t you list prices online?", a: "Two homes with the same number of bedrooms can need very different amounts of work. A listed price would be wrong for most people, so we quote each job." },
    ],
  },
  {
    h2: "What We Clean",
    id: "services",
    items: [
      homeFaqs[1],
      homeFaqs[2],
      homeFaqs[3],
      { q: "Can I add tasks like blinds, the fridge or dishes?", a: "Yes. Give us a little notice so we can plan the extra time." },
      homeFaqs[5],
    ],
  },
  {
    h2: "Supplies and Products",
    id: "products",
    items: [
      { q: "Do I need to buy cleaning supplies?", a: "No. We bring the major supplies. It’s still handy to keep a mop and a bucket at home for spills between visits." },
      homeFaqs[4],
      { q: "Can you use my own products?", a: "Yes. Leave them out and tell us which surfaces they’re for." },
    ],
  },
  {
    h2: "Our Team",
    id: "team",
    items: [
      { q: "Who will be cleaning my home or building?", a: "People we have vetted and trained. Many of our employees have been with us for a long time and have worked in homes, offices and apartment buildings." },
      { q: "Will I have the same cleaner every time?", a: "We can’t promise that for every visit. Your list and preferences stay the same whoever comes." },
      { q: "Who owns House Pals?", a: "Vickie Vasiloudis, who founded the company in 1994. [Read her story](/about/our-founder/)." },
    ],
  },
  {
    h2: "Visits and Scheduling",
    id: "scheduling",
    items: [
      homeFaqs[7],
      { q: "Do I have to be home during the cleaning?", a: "No. We can clean while you’re there or while you’re out. Tell us which you prefer." },
      { q: "Do I need to do anything before you arrive?", a: "We’ll let you know before the first visit. Picking up loose items helps, and our [ten-minute list](/blog/prepare-home-for-professional-cleaners/) covers the rest." },
      { q: "What are your hours?", a: "Monday to Friday, 9 am to 5 pm. We’re closed on Saturday and Sunday." },
      homeFaqs[6],
    ],
  },
];
