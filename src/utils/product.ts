export type Product = { name: string; price: number };

export const parsePrice = (text: string): number => Number(text.replace(/\D/g, '')); // "Rs. 500" -> 500