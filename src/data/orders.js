// The order data of SwiftKart.
// The first order is the live tracked order; the others are
// recent orders shown in the orders list (used by the search).

export const STAGES = ["Order Placed", "Preparing", "Out for Delivery", "Delivered"];

export const mainOrder = {
  id: "SK-7841",
  customer: "Priya Sharma",
  items: [
    { name: "Paneer Butter Masala", price: 320, quantity: 1 },
    { name: "Butter Naan", price: 80, quantity: 2 },
    { name: "Mango Lassi", price: 60, quantity: 1 }
  ],
  total: 460,
  address: "42, MG Road, Bangalore"
};

export const otherOrders = [
  {
    id: "SK-7842",
    customer: "Rohan Mehta",
    items: [
      { name: "Veg Biryani", price: 250, quantity: 1 },
      { name: "Raita", price: 40, quantity: 1 }
    ],
    total: 290,
    address: "HSR Layout, Bangalore",
    status: "Preparing"
  },
  {
    id: "SK-7839",
    customer: "Ananya Iyer",
    items: [
      { name: "Masala Dosa", price: 120, quantity: 1 },
      { name: "Filter Coffee", price: 50, quantity: 1 }
    ],
    total: 170,
    address: "Koramangala, Bangalore",
    status: "Delivered"
  },
  {
    id: "SK-7835",
    customer: "Vikram Singh",
    items: [{ name: "Chole Bhature", price: 180, quantity: 1 }],
    total: 180,
    address: "Indiranagar, Bangalore",
    status: "Order Placed"
  }
];
