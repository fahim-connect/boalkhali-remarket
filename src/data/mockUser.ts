// Demo data for the dashboard. There is no login or backend yet, so this stands
// in for the signed-in user. Replace with real account data when it exists.

export const MOCK_USER = {
  nameBn: "রাফিয়া আক্তার",
  nameEn: "Rafia Akter",
  initialBn: "র",
  initialEn: "R",
  unionId: "shakpura",
  memberSinceBn: "জানুয়ারি ২০২৬",
  memberSinceEn: "January 2026",
};

export interface MyListing {
  productId: string; // points at an entry in MOCK_PRODUCTS so "view" opens a real page
  status: "active" | "sold";
  views: number;
  inquiries: number;
}

export const MY_LISTINGS: MyListing[] = [
  { productId: "bk-101", status: "active", views: 128, inquiries: 6 },
  { productId: "bk-103", status: "active", views: 76, inquiries: 3 },
  { productId: "bk-105", status: "active", views: 54, inquiries: 2 },
  { productId: "bk-107", status: "sold", views: 210, inquiries: 9 },
];