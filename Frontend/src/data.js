export const properties = [
  { id: "1", title: "Lake View Apartment", area: "Dhanmondi", type: "Flat", rent: 32000, beds: 3, baths: 2, status: "Vacant", image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800" },
  { id: "2", title: "Cozy Studio", area: "Banani", type: "Studio", rent: 18000, beds: 1, baths: 1, status: "Rented", image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=800" },
  { id: "3", title: "Family House", area: "Uttara", type: "House", rent: 55000, beds: 4, baths: 3, status: "Vacant", image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800" },
  { id: "4", title: "Office Space", area: "Gulshan", type: "Office", rent: 80000, beds: 0, baths: 2, status: "Rented", image: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=800" },
];

export const tenants = [
  { name: "Rahim Uddin", property: "Cozy Studio", phone: "01700-000001", rent: 18000 },
  { name: "Nusrat Jahan", property: "Office Space", phone: "01800-000002", rent: 80000 },
];

export const taka = (n) => "৳" + n.toLocaleString("en-IN");