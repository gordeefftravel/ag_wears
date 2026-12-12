// Plug real Russian delivery services / payment systems in here (CDEK, Почта России, YooKassa, T-Bank, SBP...).
export interface DeliveryProvider { id: string; label: string; price: number }
export interface PaymentProvider { id: string; label: string }
export const deliveryProviders: DeliveryProvider[] = [
  { id: "cdek", label: "Пункт выдачи (СДЭК)", price: 350 },
  { id: "post", label: "Почта России", price: 300 },
  { id: "courier", label: "Курьер, Санкт-Петербург", price: 450 },
];
export const paymentProviders: PaymentProvider[] = [
  { id: "card", label: "Картой онлайн" }, { id: "sbp", label: "СБП" }, { id: "cod", label: "При получении" },
];
