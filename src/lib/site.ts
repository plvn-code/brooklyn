/** Store facts — from the Instagram profile @brooklyn_shop_if (bio, captions, highlight «❕»).
 *  Bio: «Жіночий одяг, сукні, джинси, корсети · Те, що потрібно саме тобі🤍 · Надсилаємо щодня · Накладний платіж ·
 *  Обмін та повернення · Пн-сб 10-19, Нд 10-18 · З вами @natalia.paholik · Galytska 47, Ivano-Frankivsk 76018».
 *  Highlight «❕»: доставка Новою поштою та Укрпоштою; оплата — повна сума на карту або накладений платіж
 *  з передоплатою 200 ₴; −10% на наступну покупку за позначку в сторіс. No phone number is published. */
export const site = {
  name: "BROOKLYN",
  full: "Brooklyn Shop",
  tagline: "Те, що потрібно саме тобі",
  about: "Жіночий одяг · сукні · джинси · корсети",
  city: "Івано-Франківськ",
  address: "вул. Галицька, 47",
  addressFull: "Івано-Франківськ, вул. Галицька, 47",
  hours: "Пн–Сб 10:00–19:00",
  hoursSun: "Нд 10:00–18:00",
  manager: "natalia.paholik",
  mapUrl: "https://www.google.com/maps/search/?api=1&query=%D0%93%D0%B0%D0%BB%D0%B8%D1%86%D1%8C%D0%BA%D0%B0+47%2C+%D0%86%D0%B2%D0%B0%D0%BD%D0%BE-%D0%A4%D1%80%D0%B0%D0%BD%D0%BA%D1%96%D0%B2%D1%81%D1%8C%D0%BA",
  instagram: "brooklyn_shop_if",
  instagramUrl: "https://www.instagram.com/brooklyn_shop_if/",
  /** opens a Direct chat — the shop takes orders in Direct */
  directUrl: "https://ig.me/m/brooklyn_shop_if",
  prepay: 200,
  url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3054",
};
