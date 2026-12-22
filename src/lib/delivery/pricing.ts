
export type DeliveryMethod = "doorstep" | "pickup";

export type DeliveryZone = {
  id: string;
  name: string;
  counties: string[];
  doorstepPrice: number;
  pickupPrice: number;
  enabled: boolean;
};

export type DeliveryQuote = {
  available: boolean;
  zone: string | null;
  fee: number | null;
  confirmed: boolean;
};

export const DELIVERY_ZONES: DeliveryZone[] = [
  {
    id: "nairobi",
    name: "Nairobi",
    counties: ["Nairobi"],
    doorstepPrice: 0,
    pickupPrice: 0,
    enabled: true,
  },
  {
    id: "metropolitan",
    name: "Nairobi Metropolitan",
    counties: ["Kiambu", "Machakos", "Kajiado"],
    doorstepPrice: 0,
    pickupPrice: 0,
    enabled: true,
  },
  {
    id: "rest-of-kenya",
    name: "Rest of Kenya",
    counties: [
      "Mombasa", "Kwale", "Kilifi", "Tana River", "Lamu",
      "Taita Taveta", "Garissa", "Wajir", "Mandera",
      "Marsabit", "Isiolo", "Meru", "Tharaka Nithi",
      "Embu", "Kitui", "Makueni", "Nyandarua", "Nyeri",
      "Kirinyaga", "Murang'a", "Turkana", "West Pokot",
      "Samburu", "Trans Nzoia", "Uasin Gishu", "Elgeyo Marakwet",
      "Nandi", "Baringo", "Laikipia", "Nakuru", "Narok",
      "Kakamega", "Vihiga", "Bungoma", "Busia",
      "Siaya", "Kisumu", "Homa Bay", "Migori",
      "Kisii", "Nyamira",
    ],
    doorstepPrice: 0,
    pickupPrice: 0,
    enabled: true,
  },
];

export function calculateDelivery(
  county: string,
  method: DeliveryMethod
): DeliveryQuote {
  const normalizedCounty = county.trim().toLowerCase();

  const zone = DELIVERY_ZONES.find(
    (item) =>
      item.enabled &&
      item.counties.some(
        (name) => name.toLowerCase() === normalizedCounty
      )
  );

  if (!zone) {
    return {
      available: false,
      zone: null,
      fee: null,
      confirmed: false,
    };
  }

  const fee =
    method === "doorstep"
      ? zone.doorstepPrice
      : zone.pickupPrice;

  return {
    available: true,
    zone: zone.id,
    fee,
    confirmed: fee > 0,
  };
}
