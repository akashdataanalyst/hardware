// ============================================================
//  SITE SETTINGS — change your shop details here
// ============================================================
const SITE = {
  brand: "Shree Sanitary",
  tagline: "Bath & Kitchen Solutions",
  phone: "+91 98765 43210",
  whatsapp: "919876543210",          // country code + number, no "+" or spaces
  email: "info@shreesanitary.in",
  address: "Shop No. 12, Main Market, Your City, India - 000000",
  hours: "Mon - Sat: 9:30 AM - 8:30 PM",
  mapQuery: "Main Market Your City India"
};

// ============================================================
//  CATEGORIES
// ============================================================
const CATEGORIES = [
  { id: "faucets",     name: "Faucets",               space: "bathroom", color: "#0e5a74" },
  { id: "showers",     name: "Showers",               space: "bathroom", color: "#2b7a8c" },
  { id: "basins",      name: "Wash Basins",           space: "bathroom", color: "#5a6f80" },
  { id: "closets",     name: "Water Closets",         space: "bathroom", color: "#3d556b" },
  { id: "accessories", name: "Bath Accessories",      space: "bathroom", color: "#8a6d3b" },
  { id: "sinks",       name: "Kitchen Sinks",         space: "kitchen",  color: "#4b5d4a" },
  { id: "pipes",       name: "Pipes & Fittings",      space: "kitchen",  color: "#7a4b3a" },
  { id: "tiles",       name: "Tiles & Surfaces",      space: "bathroom", color: "#6b5b7a" }
];

// ============================================================
//  PRODUCTS — add / edit / remove products here
//  (put image: "images/your-photo.jpg" to use a real photo)
// ============================================================
const PRODUCTS = [
  { id: 1,  name: "Single Lever Basin Mixer",        cat: "faucets",     price: 3450,  mrp: 4990,  tag: "New",        desc: "Brass body with chrome finish, ceramic cartridge, 5-year warranty." },
  { id: 2,  name: "Wall Mixer with Bend",            cat: "faucets",     price: 4290,  mrp: 5800,  tag: "",           desc: "Hot & cold wall mixer for shower and bath, quarter-turn fittings." },
  { id: 3,  name: "Sink Cock with Swivel Spout",     cat: "faucets",     price: 1890,  mrp: 2600,  tag: "Bestseller", desc: "360° swivel spout for kitchen sink, aerator for water saving." },
  { id: 4,  name: "Rain Shower 8 inch",              cat: "showers",     price: 2790,  mrp: 3900,  tag: "New",        desc: "Square ABS overhead shower with anti-lime silicone nozzles." },
  { id: 5,  name: "Hand Shower with Hose",           cat: "showers",     price: 1290,  mrp: 1850,  tag: "",           desc: "3-flow hand shower, 1.5 m stainless steel hose and holder." },
  { id: 6,  name: "Health Faucet Set",               cat: "showers",     price: 690,   mrp: 990,   tag: "Bestseller", desc: "ABS health faucet with 1 m PVC tube and wall hook." },
  { id: 7,  name: "Table Top Wash Basin",            cat: "basins",      price: 3990,  mrp: 5490,  tag: "New",        desc: "Glossy white ceramic counter-top basin, 500 x 380 mm." },
  { id: 8,  name: "Wall Hung Wash Basin",            cat: "basins",      price: 1850,  mrp: 2490,  tag: "",           desc: "Classic wall-mounted basin with fixing bolts included." },
  { id: 9,  name: "One Piece Water Closet",          cat: "closets",     price: 13990, mrp: 18500, tag: "Bestseller", desc: "S-trap, dual flush 3/6 L, soft-close seat cover." },
  { id: 10, name: "Wall Hung Water Closet",          cat: "closets",     price: 9890,  mrp: 12990, tag: "",           desc: "Rimless design for easy cleaning, concealed cistern compatible." },
  { id: 11, name: "Indian Pan (Orissa Type)",        cat: "closets",     price: 1450,  mrp: 1990,  tag: "",           desc: "Vitreous china squatting pan, 580 mm." },
  { id: 12, name: "Towel Rack 24 inch",              cat: "accessories", price: 990,   mrp: 1490,  tag: "",           desc: "Stainless steel 304 double towel rail, rust-proof." },
  { id: 13, name: "Soap Dish & Tumbler Set",         cat: "accessories", price: 790,   mrp: 1190,  tag: "New",        desc: "Chrome finish wall-mounted soap dish and tumbler holder." },
  { id: 14, name: "Stainless Steel Kitchen Sink",    cat: "sinks",       price: 4590,  mrp: 6290,  tag: "Bestseller", desc: "Single bowl 24 x 18 inch, matte finish, with waste coupling." },
  { id: 15, name: "Quartz Double Bowl Sink",         cat: "sinks",       price: 11990, mrp: 15990, tag: "New",        desc: "Scratch-resistant granite quartz, 45 x 20 inch." },
  { id: 16, name: "CPVC Pipe 1/2 inch (3 m)",        cat: "pipes",       price: 240,   mrp: 310,   tag: "",           desc: "Hot & cold water CPVC pipe, SDR 11." },
  { id: 17, name: "Angle Valve (Pack of 2)",         cat: "pipes",       price: 560,   mrp: 790,   tag: "",           desc: "Brass angle valves with wall flange, 1/2 inch." },
  { id: 18, name: "Glossy Wall Tile 300x600",        cat: "tiles",       price: 52,    mrp: 70,    tag: "",           desc: "Price per sq. ft. Ceramic glazed wall tile, marble look." },
  { id: 19, name: "Anti-Skid Floor Tile 600x600",    cat: "tiles",       price: 68,    mrp: 90,    tag: "New",        desc: "Price per sq. ft. Matt finish, ideal for bathrooms." },
  { id: 20, name: "Concealed Cistern Kit",           cat: "closets",     price: 7490,  mrp: 9990,  tag: "",           desc: "In-wall cistern with frame and dual-flush plate." }
];

const BLOGS = [
  { title: "How to choose the right faucet for your bathroom", date: "10 Dec 2026", cat: "faucets",
    text: "Single lever or two handle? Wall mount or deck mount? A quick guide to picking taps that last." },
  { title: "5 small bathroom ideas that make space feel bigger", date: "02 Dec 2026", cat: "tiles",
    text: "Wall-hung closets, large-format tiles and smart storage can transform a compact bathroom." },
  { title: "Water-saving fittings: save up to 40% water", date: "25 Nov 2026", cat: "showers",
    text: "Dual-flush cisterns, aerators and low-flow showers are easy upgrades for every home." }
];
