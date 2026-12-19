export type CustomerReview = {
  name: string;
  location: string;
  service: string;
  rating: number;
  quote: string;
};

export const customerReviews: readonly CustomerReview[] = [
  {
    name: "Michael Thompson",
    location: "Toronto",
    service: "Scrap car removal",
    rating: 5,
    quote: "Had an old Honda Civic just sitting in the driveway for months. Called for scrap car removal and they came the next day, paid cash on the spot, and hauled it away. Super easy process, no hassle at all. Would use them again.",
  },
  {
    name: "Sarah Patel",
    location: "Scarborough",
    service: "Cash for cars",
    rating: 4,
    quote: "Needed to get rid of a junk car that wouldn’t start. They gave a fair cash for cars offer, showed up on time, and took care of everything. Only reason it’s not 5 stars is I waited about 20 minutes for the truck, but overall solid experience.",
  },
  {
    name: "David Nguyen",
    location: "North York",
    service: "Accident-damaged removal",
    rating: 5,
    quote: "Accident-damaged car after a fender bender. Insurance wrote it off and I just wanted it gone. These guys took it, paid decent money, and made the whole thing straightforward. Quick Toronto service. Recommended.",
  },
  {
    name: "Emily Wilson",
    location: "Etobicoke",
    service: "Used car buying",
    rating: 5,
    quote: "Sold my used car to them instead of dealing with private buyers. Cash offer was fair, paperwork was simple, and they picked it up from my place. No games or last-minute lowballing. Happy with how it went.",
  },
  {
    name: "James Campbell",
    location: "Mississauga",
    service: "Junk car removal",
    rating: 4,
    quote: "Junk car removal for an old beater. They came out, inspected it, gave me cash, and towed it same day. Covered the GTA no problem. Communication was clear the whole time.",
  },
  {
    name: "Priya Sharma",
    location: "Toronto",
    service: "Scrap car removal",
    rating: 5,
    quote: "Had a scrap car with no plates just sitting around. Called for scrap removal and they handled the tow and payment without any drama. Paid what they quoted. Good local option if you need something hauled away fast.",
  },
  {
    name: "Robert MacLeod",
    location: "Brampton",
    service: "Used car buying",
    rating: 5,
    quote: "Used car buying service – traded in my older vehicle and got cash same day. Process was transparent and they didn’t try to nickel-and-dime me. Would recommend to anyone in the Toronto area looking to sell without the private sale headache.",
  },
  {
    name: "Jessica Brown",
    location: "Markham",
    service: "Accident-damaged removal",
    rating: 4,
    quote: "Accident-damaged vehicle removal after a minor crash. They came, assessed it, paid cash, and took it. Pretty painless. Only minor note is the initial callback took a bit longer than expected, but once booked everything went smoothly.",
  },
  {
    name: "Kevin O’Brien",
    location: "Vaughan",
    service: "Junk car removal",
    rating: 5,
    quote: "Called for junk car removal. Old Camry that was beyond repair. Fair cash offer, professional crew, and they cleaned up after loading it. No complaints at all.",
  },
  {
    name: "Amanda Chen",
    location: "Toronto",
    service: "Scrap removal & cash for cars",
    rating: 5,
    quote: "Scrap car removal + cash for cars. Had two older vehicles I needed gone. They took both, paid on the spot, and made it simple. Covers Toronto and surrounding areas well. Genuine service, no runaround.",
  },
];

const ratingTotal = customerReviews.reduce((total, review) => total + review.rating, 0);

export const reviewSummary = {
  count: customerReviews.length,
  average: (ratingTotal / customerReviews.length).toFixed(1),
};
