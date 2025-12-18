export const formatDate = (date: Date) => {
  return new Intl.DateTimeFormat("vi-VN", {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(date));
};

export const formatCurrency = (value: number) => {
  return new Intl.NumberFormat("vi-VN", {
    style: "currency",
    currency: "VND",
  }).format(value);
};

export const formatImageUrl = (url: string) => {
  return typeof window !== "undefined"
    ? window.ENV.VITE_BACKEND_URL + url
    : import.meta.env.VITE_BACKEND_URL + url;
};
