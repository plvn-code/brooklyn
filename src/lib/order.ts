/** Delivery (highlight «❕»): Nova Poshta and Ukrposhta, sent every day; or pickup / fitting in the showroom. */
export const DELIVERY: { id: string; label: string; hint: string; place: string; shop?: boolean }[] = [
  { id: "np-branch", label: "Нова пошта · відділення", hint: "Номер відділення або поштомату", place: "Відділення № 12" },
  { id: "np-courier", label: "Нова пошта · курʼєр", hint: "Адреса: вулиця, будинок, квартира", place: "вул. Незалежності, 10, кв. 4" },
  { id: "ukr", label: "Укрпошта", hint: "Індекс і адреса відділення", place: "76018, вул. Галицька, 1" },
  { id: "shop", label: "Самовивіз · Івано-Франківськ", hint: "", place: "", shop: true },
];

/** Payment (highlight «❕») */
export const PAYMENT: { id: string; label: string; hint: string }[] = [
  { id: "card", label: "Повна оплата на карту", hint: "Реквізити надішле менеджер після підтвердження" },
  { id: "cod", label: "Накладений платіж", hint: "Передоплата 200 ₴, решта — при отриманні" },
];

export const CONTACT: { id: string; label: string }[] = [
  { id: "instagram", label: "Instagram" },
  { id: "telegram", label: "Telegram" },
  { id: "viber", label: "Viber" },
  { id: "phone", label: "Дзвінок" },
];

/** size option when the customer wants the manager to pick it */
export const HELP_SIZE = "Підберіть мені";
