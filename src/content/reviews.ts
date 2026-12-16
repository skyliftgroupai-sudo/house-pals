/**
 * Customer reviews carried over word for word from house-pals.com/testimonial/.
 * `short` is an unaltered excerpt of `full`.
 * Left out on purpose: the "Cesar S." review on the old page, which is about a different company (Speedy Restoration).
 */
export const reviews = {
  bret: {
    name: "Bret F.", about: "Home cleaning, customer for over 10 years", kind: "home",
    short: "They tend to keep the same workers for many years – a sure sign that they treat them decently, unlike a lot of other services.",
    full: "I’ve been using House Pals for over 10 years. They do a nice job of cleaning the place at a fair price. They tend to keep the same workers for many years – a sure sign that they treat them decently, unlike a lot of other services. And I really appreciate that I don’t have a succession of strange faces coming into my house like many of the other services with high employee turnover.",
  },
  mike: {
    name: "Mike T.", about: "Home cleaning, San Bruno", kind: "home",
    short: "Vickie and her team came out to my house with a 2 hour notice, cleaned extremely well and were very friendly.",
    full: "AMAZING. If I can describe my entire experience with House Pals, it would simply be the word AMAZING. Vickie and her team came out to my house with a 2 hour notice, cleaned extremely well and were very friendly. I had multiple companies come out for an estimate and they were all quoting me nearly double what house pals was. I asked House Pals to start as soon as they could and they told me tomorrow, however Vickie the owner had told me hey could do it today if I truly wanted to. I accepted that and had services done.",
  },
  kris: {
    name: "kris n.", about: "Home cleaning, customer for over a decade", kind: "home",
    short: "I’ve got two cats and they are careful to make sure they don’t get out or trapped in a closet. I know that i can trust them and that they will leave my house sparkling.",
    full: "i’ve used House Pals for over a decade now. Vickie and her team are great to work with – very understanding of my need for occasional schedule changes. I’ve got two cats and they are careful to make sure they don’t get out or trapped in a closet. I know that i can trust them and that they will leave my house sparkling. They were also the cleaners for the last building i lived in and they were awesome keeping all the common areas clean & tidy.",
  },
  bob: {
    name: "Bob P.", about: "Building cleaning, customer for about 5 years", kind: "building",
    short: "We’ve had House Pals taking care of our building for the past 5 years or so and they do a great job.",
    full: "We’ve had House Pals taking care of our building for the past 5 years or so and they do a great job. Steven has been managing our building for the past year or so and things have been going really well. He is very communicative and takes care of everything we need. I’d highly recommend using them!",
  },
  mariah: {
    name: "Mariah S.", about: "Move-in cleaning", kind: "home",
    short: "Vickie and her team were extremely thorough and went above and beyond to make sure our house was move in ready!",
    full: "I’m 7 months pregnant and we wanted to make sure our house was move in ready. We called Vickie and within 30 minutes they came out to give us an estimate. Within an hour after that she was able to offer same day service at a great price ! Vickie and her team were extremely thorough and went above and beyond to make sure our house was move in ready! We are extremely grateful to have come across her services! We would definitely use her again and recommend to anyone looking for cleaning services !",
  },
  angeli: {
    name: "Angeli S.", about: "One-time home cleaning", kind: "home",
    short: "They were on time and did a great job with everything…dusting, windows, vacuuming, mopping, dishes, etc.",
    full: "I am 8.5 months pregnant and I wanted to get the house cleaned before our baby arrived. Vicky came to my house to do an estimate the day after I called her. They were on time and did a great job with everything…dusting, windows, vacuuming, mopping, dishes, etc. I will definitely be using House Pals again!",
  },
  tammi: {
    name: "Tammi m.", about: "Townhouse deep cleaning", kind: "home",
    short: "Not only did she do a deep cleaning of our townhouse she was on time and stayed as long as needed to get the job done.",
    full: "Today was the first time I used House Pals, and I would defiantly recommend Vicky. She is easy to talk to and very professional. Not only did she do a deep cleaning of our townhouse she was on time and stayed as long as needed to get the job done. Thanks Vicky!!",
  },
  jackie: {
    name: "Jackie M.", about: "Recurring home cleaning", kind: "home",
    short: "If you need something ‘extra’ done like dust the blinds or clean the fridge, they will add that service for you no problem with a bit of advanced notice.",
    full: "We’ve been using House Pals for about a year now and have been very pleased with their professionalism, courtesy, reliability, and quality of service. We hired a service when I was about 6 months into my pregnancy…I just couldn’t deal with the cleaning alone anymore. I had never had a cleaning service before so engaged a service VERY reluctantly. But from the very first encounter, House Pals eased all my worries and made an effortless transition for me. From Day One I was hooked. They made our lives SO much easier and took a huge burden off my shoulders. They are very reliable and honest. I never worry about a thing. If you need something ‘extra’ done like dust the blinds or clean the fridge, they will add that service for you no problem with a bit of advanced notice. They are also as flexible as possible if you need to change the cleaning day or time. They assign you a general time frame (say morning between 10 and 12) but then keep in touch with you ‘day of’ to let you know when they will arrive within a 30 min to 1 hour window which is really helpful for me. You can feel free to point out anything they may have mistakenly missed or something you want more attention to and they’ll get it right away without hesitiation. They are a breeze to work with and very nice folks to boot. Use House Pals! You’ll be glad you did!",
  },
  keith: {
    name: "Keith M.", about: "House and office cleaning", kind: "building",
    short: "House Pals offers excellent house and business office cleaning services and I’ve used them for both types of cleaning many times over the past year.",
    full: "House Pals offers excellent house and business office cleaning services and I’ve used them for both types of cleaning many times over the past year. Their staff is efficient, courteous, communicate well and are always willing to please and go the ‘extra mile’ to give me what I want. Use House Pals – Very Highly Recommended!",
  },
} as const;
export type ReviewKey = keyof typeof reviews;
