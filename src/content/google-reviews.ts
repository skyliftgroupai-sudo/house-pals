/**
 * Read from the House Pals Google Business Profile on 2026-12-16, word for word.
 * The profile had 17 reviews: 10 five-star reviews with text (all shown here), 6 five-star ratings
 * without text, and one critical review. The average below includes all 17, and the site links to the full list.
 * Update `score` and `count` whenever the profile changes.
 */
export const googleRating = { score: "4.8", count: 17, checked: "December 2026" };

export type GoogleReview = { name: string; about: string; text: string[] };

export const googleReviews = {
  patty: {
    name: "Patty McIntyre", about: "Airbnb property",
    text: [
      "I have never encountered such a thorough cleaning until I contracted House Pals.",
      "You do not have to tell them anything. They will scrutinize your property and take the initiative to do it. They always point out anything they need to do that is over and above the norm.",
      "Before we hired them, we had many complaints about the cleanings. We lost $1000’s in bookings for our Airbnb property. Now, I have never had a complaint and business is booming.",
      "They are honest, hard working and ambitious.",
      "You will never have a regret. I would use no one else.",
      "Thank you so much Vicki and Steve and your crew. Patty",
    ],
  },
  louise: {
    name: "Louise Markison", about: "Customer for over a decade",
    text: ["We have used House Pals for over a decade, and they are the best house cleaners in the city! They are kind, hardworking, and detail oriented. From vacuuming to cleaning a kitchen and everything in between, House Pals has the magic touch and skill set to conquer all cleaning tasks! I wholeheartedly recommend House Pals to everyone and I’m very grateful for their services!"],
  },
  bretForeman: {
    name: "Bret Foreman", about: "Customer for almost 20 years",
    text: ["I’ve used House Pals for almost 20 years and they’ve been a reliable and thorough cleaning service that whole time. I’ve never had anything broken or stolen and they can adjust their cleaning schedule to meet my needs."],
  },
  jamie: {
    name: "Jamie Wong", about: "Workplace cleaning",
    text: [
      "Steve and Vicki are very busy but very responsive and always do what ever it takes to squeeze me in ad hoc. Steve and his crew do an amazing job, they go above and beyond. They will lmk when we’re running low on paper supplies before it’s too late.",
      "I had a very mold stinky commercial kitchen drain that hadn’t been cleaned in more than 7 years. It was filled with black gunk. I asked steve if he could clean it and now it is sparking white and no longer smells.",
      "I appreciate that I can email them anytime and they get back to me within a day. They email invoices after each service.",
      "I highly recommend Housepals!",
    ],
  },
  krisNewton: {
    name: "Kris Newton", about: "Customer for over a decade",
    text: ["I’ve used House Pals for over a decade - Vickie and team are great. Everyone is so nice and they always leave my house sparkling. I recommend them to all my friends."],
  },
  peter: {
    name: "Peter Ludé", about: "Customer for several years",
    text: ["We’ve been using House Pals for several years, and we’re always happy with the service. Reliable, efficient and friendly- all at a fair price."],
  },
  rich: {
    name: "Rich Gelber", about: "House Pals customer",
    text: ["House Pals have always done a great job! They are thorough and reliable and a joy to work with. I would recommend them highly to anyone."],
  },
  charles: {
    name: "Charles Lowey-Ball", about: "Customer for many years",
    text: ["House Pals is a great service and I am pleased with them. I have been a client of theirs for many years and can attest to their professionalism."],
  },
  vicki: {
    name: "Vicki Stephenson", about: "Customer for 5 years",
    text: ["Worked with House Pals for 5 years...great service, always helpful and accomodating!"],
  },
  david: {
    name: "David horn", about: "House Pals customer",
    text: ["great company fair price, nice people", "Highly recommend"],
  },
} satisfies Record<string, GoogleReview>;
export type GoogleReviewKey = keyof typeof googleReviews;
