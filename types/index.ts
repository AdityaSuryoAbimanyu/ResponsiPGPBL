export type TouristSpot = {
  id: string;
  name: string;
  shortDesc: string;
  coords: { lat: number; lng: number };
  [key: string]: any;
};
