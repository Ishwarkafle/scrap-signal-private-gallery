import { siteImages } from "./site-images";

export const serviceDetails = {
  "scrap-car-removal": {
    name: "Scrap car removal", eyebrow: "END OF THE ROAD. NOT THE END OF ITS VALUE.", title: "Scrap the car.\nKeep the value.", image: siteImages.truckPortrait,
    intro: "An older car with rust, mechanical trouble or repair costs that no longer make sense? We assess its remaining value and arrange free towing after you accept an offer.",
    types: ["End-of-life sedans, SUVs and minivans", "Cars with engine or transmission failure", "High-mileage vehicles and extensive rust"],
    details: ["Year, make and model", "Current condition and whether it drives", "Whether you have the ownership permit"],
    explanation: "A scrap car’s condition, remaining parts and location help us assess an offer. You do not need to repair it, upload photos or find the VIN to start. Tell us the basics, and we’ll discuss the vehicle and pickup directly with you.",
  },
  "cash-for-cars": {
    name: "Cash for cars", eyebrow: "YOUR CAR STILL HAS SOMETHING TO GIVE.", title: "Your unwanted car.\nA cash offer.", image: siteImages.used,
    intro: "Selling a car you no longer need? Running or not, share its details for a personal cash-offer review, with free towing arranged when we agree on the purchase.",
    types: ["Running cars you are ready to sell", "Older vehicles with costly repairs", "Unwanted cars, SUVs and minivans"],
    details: ["Year, make and model", "Mechanical condition and drivability", "Mileage, if you know it"],
    explanation: "We consider the whole vehicle, not just its scrap potential. Age, mileage, mechanical condition and usable parts can affect the offer. A team member talks through the details with you before you decide whether to sell.",
  },
  "junk-car-removal": {
    name: "Junk car removal", eyebrow: "TAKE BACK YOUR PARKING SPACE.", title: "Parked for years?\nLet’s move it.", image: siteImages.driveway,
    intro: "A non-running car taking up the driveway or garage? Start with its postal code and condition. We’ll discuss an offer and coordinate free towing after you agree.",
    types: ["Unused cars sitting in driveways or garages", "Non-running and neglected vehicles", "Cars with missing parts or flat tyres"],
    details: ["Year, make and model", "Whether it runs or drives", "Missing parts and any other condition notes"],
    explanation: "A car does not have to run to be considered. Tell us about missing wheels, parts or other problems in the notes. During follow-up we’ll confirm whether the vehicle rolls, how it can be reached and the right collection arrangements.",
  },
  "accident-damaged-car-removal": {
    name: "Accident-damaged car removal", eyebrow: "A CLEAR NEXT STEP AFTER AN ACCIDENT.", title: "Damaged car.\nLess to deal with.", image: siteImages.accident,
    intro: "Collision damage or a vehicle that no longer drives safely? Share the basic car details and describe the damage. Our team reviews it and discusses free towing with the agreed purchase.",
    types: ["Cars with front, rear or side collision damage", "Vehicles that no longer drive after an accident", "Damaged cars with usable parts remaining"],
    details: ["Year, make and model", "Where the damage is and whether it drives", "Ownership / permit availability"],
    explanation: "Use the notes to describe what was damaged and any missing parts. Do not drive a vehicle you believe is unsafe. We will discuss its condition, access and collection needs with you before arranging towing. No photo upload is required.",
  },
  "used-car-buying": {
    name: "Used car buying", eyebrow: "READY FOR SOMETHING DIFFERENT?", title: "Your next chapter.\nYour car’s too.", image: siteImages.used,
    intro: "A working car you’re ready to move on from? We review its age, mileage and condition for a direct purchase offer. Free towing is available with the agreed pickup.",
    types: ["Daily drivers and family cars", "Used SUVs and minivans", "Older running vehicles with normal wear"],
    details: ["Year, make and model", "Mileage and overall condition", "Known mechanical issues and drivability"],
    explanation: "A running vehicle may have value beyond its parts. Give us the mileage if available and mention known mechanical issues. We review those details and contact you to discuss the car, the offer and collection without an online checkout.",
  },
  "other-services": {
    name: "Other vehicle enquiries", eyebrow: "NOT SURE WHERE YOUR CAR FITS?", title: "Start with the car.\nWe’ll help from there.", image: siteImages.recycling,
    intro: "Not sure whether your vehicle is scrap, junk or still a used-car candidate? Send the basics. We’ll discuss the most suitable option and confirm whether we can help.",
    types: ["Vehicles between used and scrap condition", "Unusual condition or missing-parts enquiries", "Cars where you are unsure of the next step"],
    details: ["Year, make and model", "Current condition and whether it drives", "A short note about what you need help with"],
    explanation: "Choose this option if the other categories do not describe your car. We will ask any necessary follow-up questions by phone or WhatsApp. If we agree to buy and collect your vehicle, we arrange free towing with you.",
  },
} as const;

export type ServiceSlug = keyof typeof serviceDetails;
export function isServiceSlug(value: string): value is ServiceSlug {
  return Object.hasOwn(serviceDetails, value);
}
