import vickie from "@/assets/photos/real-vickie.webp";
import bathtub from "@/assets/photos/real-bathtub.webp";
import walkway from "@/assets/photos/real-building-walkway.webp";
import vacant from "@/assets/photos/real-vacant-unit.webp";
import fridgeAfter from "@/assets/photos/real-fridge-after.webp";
import fridgeBefore from "@/assets/photos/real-fridge-before.webp";
import teamLiving from "@/assets/photos/stock-team-living-room.webp";
import teamVacuum from "@/assets/photos/stock-team-vacuum.webp";
import teamKitchen from "@/assets/photos/stock-team-kitchen.webp";
import windowPhoto from "@/assets/photos/stock-window.webp";
import officeCrew from "@/assets/photos/stock-office-crew.webp";
import lobbyFloor from "@/assets/photos/stock-lobby-floor.webp";
import mopping from "@/assets/photos/stock-mopping.webp";
import floorDetail from "@/assets/photos/stock-floor-detail.webp";
import kitchen from "@/assets/photos/stock-kitchen.webp";
import kitchenWhite from "@/assets/photos/stock-kitchen-white.webp";
import bathroom from "@/assets/photos/stock-bathroom.webp";
import living from "@/assets/photos/stock-living-room.webp";
import apartment from "@/assets/photos/stock-apartment.webp";
import bedroom from "@/assets/photos/stock-bedroom.webp";
import emptyRoom from "@/assets/photos/stock-empty-room.webp";
import bottles from "@/assets/photos/stock-refill-bottles.webp";
import building from "@/assets/photos/stock-apartment-building.webp";
import lounge from "@/assets/photos/stock-office-lounge.webp";
import meeting from "@/assets/photos/stock-office-meeting.webp";
import goldenGate from "@/assets/photos/stock-golden-gate.webp";
import bathroomPlants from "@/assets/photos/stock-bathroom-plants.webp";

/** `real: true` = House Pals' own photo. Everything else is illustrative stock and is never captioned as staff or a House Pals job. */
export const photos = {
  vickie: { src: vickie, alt: "Vickie Vasiloudis, owner of House Pals, smiling while her dog licks her cheek", real: true },
  bathtub: { src: bathtub, alt: "White bathtub and brown tile surround after cleaning by House Pals", real: true },
  walkway: { src: walkway, alt: "Planted entry walkway with polished stone floor at an apartment building cleaned by House Pals", real: true },
  vacant: { src: vacant, alt: "Empty apartment room with a hillside view through the window, cleaned by House Pals", real: true },
  fridgeAfter: { src: fridgeAfter, alt: "Refrigerator interior after cleaning, with clear shelves and drawers", real: true },
  fridgeBefore: { src: fridgeBefore, alt: "Refrigerator drawers before cleaning, with spills and crumbs", real: true },
  teamLiving: { src: teamLiving, alt: "Cleaner in a navy apron and pink gloves wiping a wood floor while two others dust and vacuum", real: false },
  teamVacuum: { src: teamVacuum, alt: "Two cleaners dusting a television and vacuuming a living room", real: false },
  teamKitchen: { src: teamKitchen, alt: "Three cleaners wiping the cabinets and counters of a bright kitchen", real: false },
  window: { src: windowPhoto, alt: "Person in blue gloves cleaning the inside of a large window with a squeegee", real: false },
  officeCrew: { src: officeCrew, alt: "Two cleaners mopping and wiping desks in a small office", real: false },
  lobbyFloor: { src: lobbyFloor, alt: "Cleaner working on the tile floor of a building lobby with a wet vacuum", real: false },
  mopping: { src: mopping, alt: "Cleaner mopping a wood kitchen floor", real: false },
  floorDetail: { src: floorDetail, alt: "Gloved hand wiping a spill from a wood floor with a microfiber cloth", real: false },
  kitchen: { src: kitchen, alt: "Clean kitchen with white cabinets, tiled backsplash and wooden stools", real: false },
  kitchenWhite: { src: kitchenWhite, alt: "White kitchen with a clear island and polished sink", real: false },
  bathroom: { src: bathroom, alt: "Bathroom with a clean glass shower and wide vanity", real: false },
  living: { src: living, alt: "Sunlit living room with leather chairs, a pale rug and house plants", real: false },
  apartment: { src: apartment, alt: "Small apartment living room with herringbone floor and a blue sofa", real: false },
  bedroom: { src: bedroom, alt: "Tidy bedroom with a made bed and matching nightstands", real: false },
  emptyRoom: { src: emptyRoom, alt: "Nearly empty room with bare walls and a clean pale floor", real: false },
  bottles: { src: bottles, alt: "Refillable amber spray bottles and a wooden brush beside a sink", real: false },
  building: { src: building, alt: "Apartment building with balconies seen from below", real: false },
  lounge: { src: lounge, alt: "Open office seating area with white chairs and a reading lamp", real: false },
  meeting: { src: meeting, alt: "Office meeting table beside floor-to-ceiling windows", real: false },
  goldenGate: { src: goldenGate, alt: "Golden Gate Bridge crossing the bay on a clear day", real: false },
  bathroomPlants: { src: bathroomPlants, alt: "White bathroom with a checkered floor and hanging plants", real: false },
} as const;

export type PhotoKey = keyof typeof photos;
