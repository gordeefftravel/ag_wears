// Plug real Russian delivery services / payment systems in here (CDEK, Russian Post, YooKassa, T-Bank, SBP...).
export interface DeliveryProvider { id: string; label: string; price: number }
export interface PaymentProvider { id: string; label: string }
export const deliveryProviders: DeliveryProvider[] = [
  { id: "cdek", label: "Pickup point (CDEK)", price: 350 },
  { id: "post", label: "Russian Post", price: 300 },
  { id: "courier", label: "Courier, Saint Petersburg", price: 450 },
];
export const paymentProviders: PaymentProvider[] = [
  { id: "card", label: "Card online" }, { id: "sbp", label: "SBP" }, { id: "cod", label: "On receipt" },
];
