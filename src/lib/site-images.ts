const image = (id: string, width: number, height: number, alt: string) => ({
  url: `https://images.unsplash.com/${id}?auto=format&fit=crop&fm=jpg&q=85&w=2000`,
  width,
  height,
  alt,
});

export const siteImages = {
  hero: image(
    "photo-1764200458388-65c4b0c19a95",
    1536,
    960,
    "A passenger car being transported on a flatbed tow truck",
  ),
  accident: image(
    "photo-1597328290883-50c5787b7c7e",
    1472,
    1104,
    "Silver car with a crushed hood and damaged headlight after a collision",
  ),
  driveway: image(
    "photo-1667321096364-8de621a90ee3",
    1472,
    1104,
    "Car parked in a residential driveway",
  ),
  used: image(
    "photo-1791356775785-eaf7e0171fc8",
    1472,
    1104,
    "Black Ford Everest SUV parked on a paved driveway",
  ),
  recycling: image(
    "photo-1693925380766-830b8062495d",
    1472,
    1104,
    "Rows of damaged and dismantled vehicles in an automotive scrapyard",
  ),
  truckPortrait: image(
    "photo-1673187139211-1e7ec3dd60ec",
    1152,
    1440,
    "A red car secured on a flatbed tow truck for vehicle recovery",
  ),
} as const;
