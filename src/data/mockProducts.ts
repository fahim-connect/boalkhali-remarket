export interface Product {
  id: string;
  title: string;
  titleEn: string;
  price: number | null; // null if free or exchange-only
  listingType: "sell" | "exchange" | "free";
  category: string;
  categoryEn: string;
  condition: "নতুন" | "খুব ভালো" | "ভালো" | "চলনসই";
  conditionEn: "Brand New" | "Like New" | "Good" | "Fair";
  location: string;
  locationEn: string;
  union: string;
  postedTime: string;
  postedTimeEn: string;
  imageUrl: string;
  sellerName: string;
  sellerPhone: string;
  exchangeDetails?: string;
  exchangeDetailsEn?: string;
  description: string;
  descriptionEn: string;
  verifiedLocal: boolean;
}

export const BOALKHALI_UNIONS = [
  { id: "all", nameBn: "সকল এলাকা (বোয়ালখালী)", nameEn: "All Areas (Boalkhali)" },
  { id: "gomdandi-pourashava", nameBn: "পৌরসভা (গোমদণ্ডী)", nameEn: "Gomdandi Municipality" },
  { id: "shakpura", nameBn: "শাকপুরা", nameEn: "Shakpura" },
  { id: "west-gomdandi", nameBn: "পশ্চিম গোমদণ্ডী", nameEn: "West Gomdandi" },
  { id: "kanungopara", nameBn: "কানুনগোপাড়া", nameEn: "Kanungopara" },
  { id: "popadia", nameBn: "পোপাদিয়া", nameEn: "Popadia" },
  { id: "sarowatali", nameBn: "সারোয়াতলী", nameEn: "Sarowatali" },
  { id: "sripur-kharandwip", nameBn: "শ্রীপুর-খরণদ্বীপ", nameEn: "Sripur-Kharandwip" },
  { id: "ahla-karaldenga", nameBn: "আহলা করলডেঙ্গা", nameEn: "Ahla Karaldenga" },
  { id: "charandwip", nameBn: "চরণদ্বীপ", nameEn: "Charandwip" },
  { id: "amuchia", nameBn: "আমূচিয়া", nameEn: "Amuchia" },
];

export const CATEGORIES = [
  {
    id: "mobiles",
    nameBn: "মোবাইল ও গ্যাজেট",
    nameEn: "Mobiles & Gadgets",
    iconName: "Smartphone",
    count: 28,
  },
  {
    id: "electronics",
    nameBn: "ইলেকট্রনিক্স",
    nameEn: "Electronics",
    iconName: "Tv",
    count: 34,
  },
  {
    id: "furniture",
    nameBn: "আসবাবপত্র",
    nameEn: "Furniture",
    iconName: "Armchair",
    count: 19,
  },
  {
    id: "fashion",
    nameBn: "পোশাক ও ফ্যাশন",
    nameEn: "Clothing & Fashion",
    iconName: "Shirt",
    count: 42,
  },
  {
    id: "books",
    nameBn: "বই ও শিক্ষা",
    nameEn: "Books & Education",
    iconName: "BookOpen",
    count: 53,
  },
  {
    id: "home",
    nameBn: "ঘর ও রান্নাঘর",
    nameEn: "Home & Kitchen",
    iconName: "Utensils",
    count: 22,
  },
  {
    id: "vehicles",
    nameBn: "যানবাহন ও সাইকেল",
    nameEn: "Vehicles & Cycles",
    iconName: "Bike",
    count: 16,
  },
  {
    id: "agriculture",
    nameBn: "কৃষি ও অন্যান্য",
    nameEn: "Agriculture & Misc",
    iconName: "Sprout",
    count: 31,
  },
];

export const MOCK_PRODUCTS: Product[] = [
  {
    id: "bk-101",
    title: "ফিনিক্স ২৬ ইঞ্চি গিয়ার বাইসাইকেল (খুব ভালো রানিং)",
    titleEn: "Phoenix 26-Inch Gear Bicycle (Smooth Running)",
    price: 3600,
    listingType: "sell",
    category: "যানবাহন ও সাইকেল",
    categoryEn: "Vehicles & Cycles",
    condition: "ভালো",
    conditionEn: "Good",
    location: "শাকপুরা চৌমুহনী বাজার, বোয়ালখালী",
    locationEn: "Shakpura Chowmuhani Bazar, Boalkhali",
    union: "shakpura",
    postedTime: "২ ঘণ্টা আগে",
    postedTimeEn: "2 hours ago",
    imageUrl: "https://images.unsplash.com/photo-1485965120184-e220f721d03e?auto=format&fit=crop&w=800&q=80",
    sellerName: "মোঃ জামশেদ আলম",
    sellerPhone: "01819-XXXXXX",
    description: "সাইকেলটি ব্যক্তিগত ব্যবহারের জন্য কেনা হয়েছিল। কোনো সমস্যা নেই, টায়ার নতুন লাগানো। সরাসরি এসে চালিয়ে দেখে নিতে পারেন।",
    descriptionEn: "Bought for personal commute. Smooth riding condition, brand new tires. Feel free to test ride in person.",
    verifiedLocal: true,
  },
  {
    id: "bk-102",
    title: "এইচএসসি বিজ্ঞান বিভাগের পূর্ণাঙ্গ পাঠ্যবই ও লেকচার নোটস",
    titleEn: "Complete HSC Science Textbooks & Lecture Notes Set",
    price: null,
    listingType: "free",
    category: "বই ও শিক্ষা",
    categoryEn: "Books & Education",
    condition: "চলনসই",
    conditionEn: "Fair",
    location: "স্যার আশুতোষ সরকারি কলেজ রোড, কানুনগোপাড়া",
    locationEn: "Sir Ashutosh Govt College Road, Kanungopara",
    union: "kanungopara",
    postedTime: "৪ ঘণ্টা আগে",
    postedTimeEn: "4 hours ago",
    imageUrl: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=800&q=80",
    sellerName: "তাসনিম আক্তার",
    sellerPhone: "01722-XXXXXX",
    description: "আমার এইচএসসি পরীক্ষা শেষ হয়েছে। যে কোনো শিক্ষার্থী ভাই-বোনের কাজে লাগলে সম্পূর্ণ বিনামূল্যে দিয়ে দেব।",
    descriptionEn: "Completed my HSC exams. Giving away these complete books free of charge to any student in need.",
    verifiedLocal: true,
  },
  {
    id: "bk-103",
    title: "সেগুন কাঠের পড়ার টেবিল ও আরামদায়ক চেয়ার",
    titleEn: "Teak Wood Study Desk with Matching Solid Chair",
    price: null,
    listingType: "exchange",
    category: "আসবাবপত্র",
    categoryEn: "Furniture",
    condition: "ভালো",
    conditionEn: "Good",
    location: "পশ্চিম গোমদণ্ডী (হাজী পাড়া), বোয়ালখালী",
    locationEn: "West Gomdandi (Haji Para), Boalkhali",
    union: "west-gomdandi",
    postedTime: "৫ ঘণ্টা আগে",
    postedTimeEn: "5 hours ago",
    imageUrl: "https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?auto=format&fit=crop&w=800&q=80",
    sellerName: "রাশেদুল হাসান",
    sellerPhone: "01815-XXXXXX",
    exchangeDetails: "ভালো ব্র্যান্ডের সিলিং ফ্যান অথবা চার্জার ফ্যানের সাথে বিনিময় গ্রহণযোগ্য।",
    exchangeDetailsEn: "Willing to exchange for a good ceiling fan or rechargeable battery fan.",
    description: "খাঁটি সেগুন কাঠের মজবুত টেবিল। স্থান স্বল্পতার কারণে দিতে চাচ্ছি। ফ্যান বা দরকারি গৃহস্থালি পণ্যের সাথে বিনিময় করতে আগ্রহী।",
    descriptionEn: "Solid teak desk in sturdy shape. Selling due to room redecorating, prefer exchanging for household appliances.",
    verifiedLocal: true,
  },
  {
    id: "bk-104",
    title: "স্যামসাং গ্যালাক্সি A13 (৪ জিবি র‍্যাম / ৬৪ জিবি রম)",
    titleEn: "Samsung Galaxy A13 (4GB RAM / 64GB Storage)",
    price: 8500,
    listingType: "sell",
    category: "মোবাইল ও গ্যাজেট",
    categoryEn: "Mobiles & Gadgets",
    condition: "খুব ভালো",
    conditionEn: "Like New",
    location: "বোয়ালখালী পৌরসভা কার্যালয়ের নিকটে, গোমদণ্ডী",
    locationEn: "Near Municipality Office, Gomdandi",
    union: "gomdandi-pourashava",
    postedTime: "আজ সকাল ১০টা",
    postedTimeEn: "Today 10:00 AM",
    imageUrl: "https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?auto=format&fit=crop&w=800&q=80",
    sellerName: "কবীর হোসেন",
    sellerPhone: "01912-XXXXXX",
    description: "অফিসিয়াল ফোন, অরিজিনাল ফাস্ট চার্জার এবং ক্যাশ মেমোসহ আছে। কোনো দাগ বা সমস্যা নেই। ব্যাটারি ব্যাকআপ অসাধারণ।",
    descriptionEn: "Official phone with authentic fast charger and purchase memo. Pristine condition with solid battery life.",
    verifiedLocal: true,
  },
  {
    id: "bk-105",
    title: "বাটারফ্লাই ঐতিহ্যবাহী হাতচালিত সেলাই মেশিন",
    titleEn: "Butterfly Traditional Hand-Crank Sewing Machine",
    price: 2900,
    listingType: "sell",
    category: "ঘর ও রান্নাঘর",
    categoryEn: "Home & Kitchen",
    condition: "ভালো",
    conditionEn: "Good",
    location: "শ্রীপুর বুড়ির দোকান মোড়, বোয়ালখালী",
    locationEn: "Sripur Burir Dokan Crossing, Boalkhali",
    union: "sripur-kharandwip",
    postedTime: "গতকাল",
    postedTimeEn: "Yesterday",
    imageUrl: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=800&q=80",
    sellerName: "রোকেয়া বেগম",
    sellerPhone: "01823-XXXXXX",
    description: "খুব মসৃণভাবে চলে। কাপড় সেলাই বা প্রশিক্ষণের জন্য একদম উপযোগী। কাঠের শক্ত ঢাকনা সাথে রয়েছে।",
    descriptionEn: "Smooth mechanical function. Great for home tailoring or learning. Comes with wooden protective case.",
    verifiedLocal: true,
  },
  {
    id: "bk-106",
    title: "ছোট বাচ্চাদের ট্রাইসাইকেল ও শিক্ষণীয় খেলনা বক্স",
    titleEn: "Kids Tricycle & Montessori Educational Toy Set",
    price: null,
    listingType: "free",
    category: "ঘর ও রান্নাঘর",
    categoryEn: "Home & Kitchen",
    condition: "চলনসই",
    conditionEn: "Fair",
    location: "পোপাদিয়া ইউনিয়ন পরিষদ সংলগ্ন, বোয়ালখালী",
    locationEn: "Adjacent to Popadia Union Parishad, Boalkhali",
    union: "popadia",
    postedTime: "গতকাল",
    postedTimeEn: "Yesterday",
    imageUrl: "https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?auto=format&fit=crop&w=800&q=80",
    sellerName: "আরিফুর রহমান",
    sellerPhone: "01711-XXXXXX",
    description: "আমার সন্তান এখন বড় হয়ে গেছে, তাই কোনো পরিবারের ছোট শিশুর জন্য সম্পূর্ণ উপহার হিসেবে দিচ্ছি। এসে নিয়ে যাবেন।",
    descriptionEn: "My child has grown up, donating freely to any family with young kids. Please pick up locally.",
    verifiedLocal: true,
  },
  {
    id: "bk-107",
    title: "বিআরবি ৫৬ ইঞ্চি অরিজিনাল কপার সিলিং ফ্যান",
    titleEn: "BRB 56-Inch Genuine Copper Wind Ceiling Fan",
    price: 1550,
    listingType: "sell",
    category: "ইলেকট্রনিক্স",
    categoryEn: "Electronics",
    condition: "খুব ভালো",
    conditionEn: "Like New",
    location: "সারোয়াতলী বেঙ্গুরা স্টেশন সংলগ্ন",
    locationEn: "Near Bengura Station, Sarowatali",
    union: "sarowatali",
    postedTime: "১ দিন আগে",
    postedTimeEn: "1 day ago",
    imageUrl: "https://images.unsplash.com/photo-1591088398332-8a7791972843?auto=format&fit=crop&w=800&q=80",
    sellerName: "সাইফুল ইসলাম",
    sellerPhone: "01814-XXXXXX",
    description: "১০০% কপার কয়েল, কোনো শব্দ নেই, বাতাস চমৎকার। ঘরের সংস্কার কাজের কারণে বিক্রি করছি।",
    descriptionEn: "100% original copper winding, noiseless operation, strong airflow. Selling due to house renovation.",
    verifiedLocal: true,
  },
  {
    id: "bk-108",
    title: "দেশি জাতের কলম করা আম্রপালি ও লিচুর চারাগাছ (৫টি)",
    titleEn: "Grafted Local Amrapali Mango & Lychee Saplings (Set of 5)",
    price: null,
    listingType: "exchange",
    category: "কৃষি ও অন্যান্য",
    categoryEn: "Agriculture & Misc",
    condition: "নতুন",
    conditionEn: "Brand New",
    location: "আহলা করলডেঙ্গা পাহাড়ি এলাকা রোড",
    locationEn: "Ahla Karaldenga Hill Road Area",
    union: "ahla-karaldenga",
    postedTime: "২ দিন আগে",
    postedTimeEn: "2 days ago",
    imageUrl: "https://images.unsplash.com/photo-1530595467537-0b5996c41f2d?auto=format&fit=crop&w=800&q=80",
    sellerName: "আবু তাহের মিয়া",
    sellerPhone: "01831-XXXXXX",
    exchangeDetails: "নারকেল চারা অথবা দেশি হাঁসের বাচ্চার সাথে বিনিময় করা যাবে।",
    exchangeDetailsEn: "Interested in exchanging for coconut saplings or indigenous ducklings.",
    description: "নিজের বাগানের কলম করা স্বাস্থ্যবান চারাগাছ। দ্রুত ফলনশীল। কৃষিপ্রেমী প্রতিবেশীদের সাথে বিনিময় করতে আগ্রহী।",
    descriptionEn: "Healthy, disease-resistant grafted saplings from home nursery. Looking to exchange with fellow gardening lovers.",
    verifiedLocal: true,
  },
];

export function getProductById(id: string): Product | undefined {
  return MOCK_PRODUCTS.find((p) => p.id === id);
}

export function getRelatedProducts(currentId: string, union: string, category: string): Product[] {
  return MOCK_PRODUCTS.filter(
    (p) => p.id !== currentId && (p.union === union || p.category === category)
  ).slice(0, 4);
}

