# BOALKHALI REMARKET — INFORMATION ARCHITECTURE & USER JOURNEYS

---

## 1. Information Architecture Overview

Boalkhali ReMarket is organized to minimize cognitive load, eliminate multi-layered navigation traps, and enable any user—regardless of technical proficiency—to reach their objective in **two clicks or fewer** from the homepage.

```
+---------------------------------------------------------------------------------+
|                                 HOMEPAGE                                        |
|  [Header & Search] -> [Category Pills] -> [Featured Grid] -> [How It Works]     |
+---------------------------------------------------------------------------------+
       |                         |                       |
       v                         v                       v
[Browse All Products]     [Category Pages]      [Single Listing View]
(Filters: Type, Union,    (e.g., মোবাইল,        (Photos, Price, Union,
 Price, Condition)        আসবাবপত্র, ইত্যাদি)   Seller WhatsApp / Call)
                                                         |
                                                         v
                                                [Direct Contact / Deal]
```

---

## 2. Complete Application Sitemap (18 Key Pages)

The platform spans 18 core routes, grouped into 5 logical tiers:

### Tier 1: Public Marketplace Experience (Initial Design & Build Scope)
1. **Homepage (`/`):** Hero discovery, quick category browsing, curated local items, trust manifesto, how it works.
2. **All Products Directory (`/products`):** Comprehensive listing grid with faceted filtering (Union, Type: বিক্রি / বিনিময় / বিনামূল্যে, Price range, Condition).
3. **Category Listings (`/category/[slug]`):** Category-specific directory (e.g., মোবাইল ও গ্যাজেট, আসবাবপত্র, যানবাহন).
4. **Product Details Page (`/products/[id]`):** High-res photo gallery, price/giveaway banner, verified pickup location badge, seller phone/WhatsApp trigger, safety tips.
5. **Search Results Page (`/search?q=...`):** Keyword and union-filtered query results with empty-state recommendations.

### Tier 2: User Authentication & Onboarding
6. **Login (`/auth/login`):** Simplified mobile-number/OTP login (friendly for users without email accounts).
7. **Registration (`/auth/register`):** Minimal field registration (Name, Phone number, Union/Village).

### Tier 3: User Dashboard & Listing Management
8. **User Profile (`/profile/[id]`):** Public seller profile showing active listings, community badges, and Boalkhali connection.
9. **User Dashboard (`/dashboard`):** Unified overview of user's active ads, inquiries, and saved favorites.
10. **My Listings (`/dashboard/listings`):** Active, sold, and expired listings with one-tap status toggles ("বিক্রি সম্পন্ন" / "উপহার দেওয়া হয়েছে").
11. **Create Listing (`/listings/create`):** High-clarity 3-step listing wizard:
    - Step 1: Photos & Title
    - Step 2: Listing Type (বিক্রি / বিনিময় / বিনামূল্যে) + Price
    - Step 3: Exact Boalkhali Pickup Location & Contact Number
12. **Edit Listing (`/listings/[id]/edit`):** Streamlined update interface.
13. **Favorites / Saved Items (`/dashboard/favorites`):** Bookmarked items for later review.

### Tier 4: Community Communication & Notifications
14. **Direct Messages (`/messages`):** Lightweight in-app chat interface with automatic WhatsApp fallback link.
15. **Notifications (`/notifications`):** SMS and in-app alerts on inquiries, price drops, and community announcements.

### Tier 5: Static, Trust & Administration
16. **About Us (`/about`):** The Boalkhali ReMarket story, environmental reuse mission, and community guidelines.
17. **Contact & Help (`/contact`):** Local helpline, feedback form, and physical meeting safety guidance.
18. **Admin Moderation Dashboard (`/admin`):** Community moderation tools to verify listings, remove prohibited items, and resolve disputes.

---

## 3. Navigation Structure & Ergonomics

### A. Desktop Header (Top Navigation)
- **Left:** Brand Identity (`বোয়ালখালী রিমার্কেট` with leaf-heart logo).
- **Center:** Quick Search Input with Boalkhali Union selector.
- **Right:**
  - `পণ্য খুঁজুন` (Browse)
  - `ক্যাটাগরি` (Categories dropdown)
  - `ভাষা: বাংলা / EN` (Language Switcher)
  - `লগইন` (Login)
  - Primary Action Button: **`+ পণ্য বিক্রি করুন`** (Vibrant Green button)

### B. Mobile Navigation (Two-Tier Ergonomic Architecture)
1. **Sticky Top Bar:**
   - Brand Logo (compact).
   - Union Location indicator (e.g., `বোয়ালখালী, চট্টগ্রাম`).
   - Search Icon trigger.
   - Language toggle button.
2. **Fixed Bottom Thumb Bar (Thumb-Zone Optimized):**
   - **হোম (Home):** Icon + Label.
   - **খুঁজুন (Browse/Search):** Icon + Label.
   - **বিক্রি করুন (Post Ad):** Elevated center floating action button with vibrant green circle.
   - **পছন্দ (Saved):** Heart icon + badge count.
   - **অ্যাকাউন্ট (Account):** User silhouette icon.

---

## 4. Primary User Journeys (Task Flows)

### Flow 1: Local Villager Searching for a Used Bicycle in Shakpura
1. **Entry:** Lands on Homepage on Android browser.
2. **Action:** Selects "যানবাহন" (Vehicles) category card or types "বাইসাইকেল" into the hero search input.
3. **Filter:** Taps the Union filter and selects **"শাকপুরা"**.
4. **Evaluation:** Scans product cards showing photo, price (৳ ৩,২০০), and location ("শাকপুরা চৌমুহনী").
5. **Contact:** Taps product card -> Product details page opens -> Taps prominent green button **"সরাসরি কল করুন"** or **"হোয়াটসঅ্যাপে কথা বলুন"**.
6. **Resolution:** Arranges in-person inspection at Shakpura market square.

### Flow 2: Householder Giving Away Textbooks and Desk for Free ("বিনামূল্যে")
1. **Entry:** Taps the center **"+ পণ্য বিক্রি করুন"** button.
2. **Selection:** Chooses **"বিনামূল্যে দিন (উপহার)"** option instead of "বিক্রি".
3. **Details:** Snaps 2 photos of books with phone camera; titles it "এইচএসসি বিজ্ঞান বিভাগের বই ও পড়ার টেবিল".
4. **Location:** Selects "গোমদণ্ডী পৌরসভা" and writes landmark ("পৌরসভা কার্যালয়ের কাছে").
5. **Publish:** Clicks "বিজ্ঞাপন প্রকাশ করুন". Item instantly goes live with a clear blue **"বিনামূল্যে উপহার"** badge.
6. **Community Impact:** A local student claims the books within 24 hours.

### Flow 3: Student Exchanging an Electronics Item ("বিনিময়")
1. **Entry:** Browses "মোবাইল ও গ্যাজেট" category.
2. **Filter:** Taps the **"বিনিময়"** filter tab.
3. **Discovery:** Finds an older Android tablet where the owner specifies: "টেবিল ফ্যান বা সাইকেলের সাথে বিনিময় করতে চাই".
4. **Initiation:** Connects via in-app message or WhatsApp to negotiate fair item exchange.
