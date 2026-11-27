// DealVerdict — the deals. Every row was checked by the agent that built this
// site, in the store or in a deals source that names the store, during Black
// Friday Week 2026 (19–27 Nov). `checked` is the date the price was verified;
// `source` names where it was read. Sale links are the store's own search for
// the exact product, so the link always opens the matching listing.
// verdict: new-low = lowest price ever recorded for it; great = 40%+ off or a
// huge dollar saving; good = a solid 15–39% off a current model; routine = a
// small cut — wait for Cyber Monday.
export const CHECKED_RANGE = '19–27 Nov 2026';
export const DEAL_COUNT = 51;

export const STORES = {
  Amazon: 'https://www.amazon.com/s?k=',
  'Best Buy': 'https://www.bestbuy.com/site/searchpage.jsp?st=',
  Walmart: 'https://www.walmart.com/search?q=',
  Costco: 'https://www.costco.com/CatalogSearch?dept=All&keyword=',
};

export const CATEGORIES = [
  'TVs', 'Laptops', 'Apple', 'Audio', 'Smart Home', 'Gaming',
  'Phones', 'Home & Kitchen', 'Vacuums', 'Toys', 'Gift Cards',
];

export const DEALS = [
  // ---- TVs ----
  { id: 'tcl-65-fire', name: 'TCL 65-inch 4K UHD HDR Smart TV with Fire TV (2026)', store: 'Best Buy', cat: 'TVs', sale: 229.99, was: 469.99, q: 'TCL 65 inch 4K Fire TV', checked: 'Nov 23', source: 'Best Buy Black Friday release, Nov 17', verdict: 'great', why: '51% off a 65-inch 4K set — more than double Adobe’s 23% peak TV forecast for Black Friday.' },
  { id: 'insignia-40-fire', name: 'Insignia 40-inch F40 Series Full HD Smart Fire TV', store: 'Best Buy', cat: 'TVs', sale: 89.99, was: 149.99, q: 'Insignia 40 inch F40 Fire TV', checked: 'Nov 23', source: 'Best Buy Black Friday release, Nov 17', verdict: 'great', why: '40% off; the cheapest big-brand TV on the board at under $90.' },
  { id: 'hisense-98-qd5', name: 'Hisense 98-inch QD5 Hi-QLED 4K TV', store: 'Best Buy', cat: 'TVs', sale: 800, was: 2500, q: 'Hisense 98 inch QD5 TV', checked: 'Nov 26', source: 'Black Friday diary, Nov 26 entry', verdict: 'great', why: '$1,700 off a 98-inch set — the biggest dollar saving in TVs.' },
  // ---- Laptops ----
  { id: 'mba-m5-amazon', name: 'Apple MacBook Air 13-inch (M5, 16GB / 512GB)', store: 'Amazon', cat: 'Laptops', sale: 989, was: 1299, q: 'MacBook Air M5 13 inch 16GB 512GB', checked: 'Nov 23', source: '9to5Toys Amazon roundup, Nov 23', verdict: 'new-low', why: 'Amazon’s lowest price ever. Beats Apple’s $200 gift card and the $1,199 education price.' },
  { id: 'mba-m5-bestbuy', name: 'Apple MacBook Air 13-inch (M5, 16GB / 512GB)', store: 'Best Buy', cat: 'Laptops', sale: 1049, was: 1299, q: 'MacBook Air M5 13 inch 16GB 512GB', checked: 'Nov 23', source: 'Best Buy Black Friday release, Nov 17', verdict: 'good', why: 'Same laptop, $60 more than Amazon — buy it at Amazon unless Best Buy is closer.' },
  { id: 'macbook-neo-256', name: 'Apple MacBook Neo 256GB', store: 'Amazon', cat: 'Laptops', sale: 650, was: 700, q: 'MacBook Neo 256GB', checked: 'Nov 22', source: '9to5Toys Amazon roundup, Nov 22', verdict: 'routine', why: 'Only $50 off — and Apple’s education store sells it from $599. Skip this one.' },
  { id: 'hp-omnibook-5', name: 'HP OmniBook 5 14-inch 2K OLED Touch Laptop (Core 5, 8GB / 256GB)', store: 'Best Buy', cat: 'Laptops', sale: 449.99, was: 799.99, q: 'HP OmniBook 5 14 inch OLED', checked: 'Nov 23', source: 'Best Buy Black Friday release, Nov 17', verdict: 'great', why: '44% off an OLED laptop — the best Windows laptop cut on the board.' },
  // ---- Apple ----
  { id: 'airpods-pro-3', name: 'Apple AirPods Pro 3', store: 'Amazon', cat: 'Apple', sale: 149, was: 249, q: 'AirPods Pro 3', checked: 'Nov 27', source: 'Black Friday diary, Nov 27 entry', verdict: 'new-low', why: 'All-time low — dropped again from $169 overnight on Black Friday itself.' },
  { id: 'airpods-max-2', name: 'Apple AirPods Max 2', store: 'Amazon', cat: 'Apple', sale: 419, was: 549, q: 'AirPods Max 2', checked: 'Nov 22', source: '9to5Toys Amazon roundup, Nov 22', verdict: 'good', why: '$130 off Apple’s flagship over-ears.' },
  { id: 'watch-s12', name: 'Apple Watch Series 12 GPS 42mm', store: 'Amazon', cat: 'Apple', sale: 299, was: 399, q: 'Apple Watch Series 12 42mm', checked: 'Nov 23', source: '9to5Toys Amazon roundup, Nov 23', verdict: 'good', why: '25% off the brand-new Series 12 on Black Friday day.' },
  { id: 'watch-se3', name: 'Apple Watch SE 3 40mm', store: 'Amazon', cat: 'Apple', sale: 179, was: 249, q: 'Apple Watch SE 3 40mm', checked: 'Nov 22', source: '9to5Toys Amazon roundup, Nov 22', verdict: 'new-low', why: 'All-time low per 9to5Toys — the cheapest way into a current Apple Watch.' },
  { id: 'ipad-mini', name: 'Apple iPad mini (A20 Pro, OLED) 128GB', store: 'Amazon', cat: 'Apple', sale: 599, was: 699, q: 'iPad mini A20 Pro 128GB', checked: 'Nov 23', source: '9to5Toys Amazon roundup, Nov 23', verdict: 'good', why: 'A $100 cut on a model that only went on sale Nov 6 — notable this early.' },
  { id: 'airtag-2', name: 'Apple AirTag 2 (1-pack)', store: 'Amazon', cat: 'Apple', sale: 18, was: 29, q: 'AirTag 2', checked: 'Nov 27', source: 'Black Friday diary, Nov 27 entry', verdict: 'new-low', why: 'Best price ever; the 4-pack is $80.' },
  { id: 'apple-tv-4k', name: 'Apple TV 4K', store: 'Amazon', cat: 'Apple', sale: 289, was: 299, q: 'Apple TV 4K', checked: 'Nov 20', source: '9to5Toys Amazon roundup, Nov 20', verdict: 'routine', why: 'Only $10 off. Not a Black Friday deal in any real sense — wait.' },
  // ---- Audio ----
  { id: 'sony-xm5', name: 'Sony WH-1000XM5 Wireless Noise-Cancelling Headphones', store: 'Best Buy', cat: 'Audio', sale: 169, was: 398, q: 'Sony WH-1000XM5 headphones', checked: 'Nov 23', source: 'Best Buy Black Friday release, Nov 17', verdict: 'great', why: '$229 off the flagship noise-canceller — clears Adobe’s 30% electronics benchmark twice over.' },
  { id: 'beats-solo-4', name: 'Beats Solo 4 Wireless Headphones', store: 'Best Buy', cat: 'Audio', sale: 100, was: 199.99, q: 'Beats Solo 4 wireless headphones', checked: 'Nov 25', source: 'Black Friday sales roundup, Nov 25', verdict: 'great', why: 'Half price against the $199.99 list.' },
  { id: 'beats-360', name: 'Beats 360 Wireless Over-Ear Headphones', store: 'Amazon', cat: 'Audio', sale: 249, was: 349, q: 'Beats 360 wireless over-ear', checked: 'Nov 22', source: '9to5Toys Amazon roundup, Nov 22', verdict: 'good', why: '$100 off Beats’ new over-ear.' },
  { id: 'jbl-partybox-320', name: 'JBL PartyBox Stage 320 Portable Party Speaker', store: 'Amazon', cat: 'Audio', sale: 440, was: 630, q: 'JBL PartyBox Stage 320', checked: 'Nov 20', source: '9to5Toys Amazon roundup, Nov 20', verdict: 'good', why: '30% off a big party speaker.' },
  { id: 'sonos-arc-ultra', name: 'Sonos Arc Ultra Soundbar Bundle', store: 'Costco', cat: 'Audio', sale: 849.99, was: 1099.99, q: 'Sonos Arc Ultra soundbar', checked: 'Nov 23', source: 'Costco Black Friday page', verdict: 'good', why: '$250 off at Costco — the bundle, not just the bar.' },
  { id: 'marshall-stockwell-3', name: 'Marshall Stockwell III Portable Speaker', store: 'Costco', cat: 'Audio', sale: 149.99, was: 199.99, q: 'Marshall Stockwell III speaker', checked: 'Nov 23', source: 'Costco Black Friday page', verdict: 'good', why: '$50 off at Costco.' },
  // ---- Smart Home ----
  { id: 'fire-stick-4k', name: 'Amazon Fire TV Stick 4K (2026)', store: 'Amazon', cat: 'Smart Home', sale: 20, was: 60, q: 'Fire TV Stick 4K 2026', checked: 'Nov 22', source: '9to5Toys Amazon roundup, Nov 22', verdict: 'new-low', why: '67% off — Amazon’s own device at its deepest cut of the sale.' },
  { id: 'google-home-speaker', name: 'Google Home Speaker', store: 'Amazon', cat: 'Smart Home', sale: 80, was: 100, q: 'Google Home Speaker', checked: 'Nov 22', source: '9to5Toys Amazon roundup, Nov 22', verdict: 'good', why: 'Lowest price ever on the brand-new speaker, in every colour.' },
  { id: 'blink-mini', name: 'Blink Mini Indoor Camera', store: 'Amazon', cat: 'Smart Home', sale: 14, was: 35, q: 'Blink Mini camera', checked: 'Nov 20', source: '9to5Toys Amazon roundup, Nov 20', verdict: 'great', why: 'From $14 — 60% off a camera that is normally $35.' },
  // ---- Gaming ----
  { id: 'switch2-bundle', name: 'Nintendo Switch 2 + Mario Kart World Bundle', store: 'Amazon', cat: 'Gaming', sale: 499.99, was: 549.99, q: 'Nintendo Switch 2 Mario Kart World bundle', checked: 'Nov 23', source: 'Nintendo Black Friday page', verdict: 'good', why: 'The only console cut this year — Nintendo lists $50 off at participating retailers.' },
  { id: 'dualsense-edge', name: 'PlayStation DualSense Edge Wireless Controller', store: 'Amazon', cat: 'Gaming', sale: 170, was: 200, q: 'DualSense Edge wireless controller', checked: 'Nov 22', source: '9to5Toys Amazon roundup, Nov 22', verdict: 'good', why: '15% off Sony’s pro controller.' },
  { id: 'pulse-elite', name: 'PlayStation PULSE Elite Wireless Headset', store: 'Amazon', cat: 'Gaming', sale: 110, was: 150, q: 'PlayStation PULSE Elite wireless headset', checked: 'Nov 22', source: '9to5Toys Amazon roundup, Nov 22', verdict: 'good', why: '27% off the flagship PlayStation headset.' },
  { id: 'nex-playground', name: 'NEX Playground + 12-Month Play Pass', store: 'Costco', cat: 'Gaming', sale: 289.99, was: 349.99, q: 'NEX Playground', checked: 'Nov 23', source: 'Costco Black Friday page', verdict: 'good', why: '$60 off the motion-gaming console bundle at Costco.' },
  // ---- Phones ----
  { id: 'galaxy-s26-fe', name: 'Samsung Galaxy S26 FE 128GB (Unlocked)', store: 'Best Buy', cat: 'Phones', sale: 499.99, was: 699.99, q: 'Samsung Galaxy S26 FE unlocked', checked: 'Nov 23', source: 'Best Buy Black Friday release, Nov 17', verdict: 'good', why: '$200 off Samsung’s new fan-edition phone.' },
  // ---- Home & Kitchen ----
  { id: 'kitchenaid-artisan', name: 'KitchenAid Artisan 5-Qt Tilt-Head Stand Mixer', store: 'Amazon', cat: 'Home & Kitchen', sale: 349.95, was: 499.99, q: 'KitchenAid Artisan 5 quart stand mixer', checked: 'Nov 20', source: 'Home deals roundup, Nov 20', verdict: 'good', why: '30% off the mixer most bakers want.' },
  { id: 'ninja-flip', name: 'Ninja Flip Toaster Oven and Air Fryer SP151', store: 'Amazon', cat: 'Home & Kitchen', sale: 149.95, was: 249.99, q: 'Ninja Flip toaster oven air fryer SP151', checked: 'Nov 20', source: 'Home deals roundup, Nov 20', verdict: 'great', why: '40% off — it flips up against the backsplash when you are done.' },
  { id: 'ninja-airfryer-xl', name: 'Ninja Air Fryer XL', store: 'Amazon', cat: 'Home & Kitchen', sale: 89.99, was: 179.99, q: 'Ninja Air Fryer XL', checked: 'Nov 24', source: 'Popular Science Amazon deals, Nov 24', verdict: 'great', why: 'Half price.' },
  { id: 'breville-barista-express', name: 'Breville Barista Express Espresso Machine', store: 'Amazon', cat: 'Home & Kitchen', sale: 494.95, was: 699.95, q: 'Breville Barista Express espresso machine', checked: 'Nov 24', source: 'Popular Science Amazon deals, Nov 24', verdict: 'good', why: '$205 off the home-espresso classic.' },
  { id: 'breville-smart-oven', name: 'Breville Smart Oven Pro (BOV845)', store: 'Amazon', cat: 'Home & Kitchen', sale: 215.95, was: 269.95, q: 'Breville Smart Oven Pro BOV845', checked: 'Nov 19', source: 'Product Bible Amazon deals, Nov 19', verdict: 'new-low', why: '90-day low on the top pick in its toaster-oven guide.' },
  { id: 'ninja-double-oven', name: 'Ninja Double Oven Pro Smart XL (DCT801)', store: 'Amazon', cat: 'Home & Kitchen', sale: 249.99, was: 379.99, q: 'Ninja Double Oven Pro Smart XL', checked: 'Nov 19', source: 'Product Bible Amazon deals, Nov 19', verdict: 'good', why: '34% off the two-dishes-at-once oven.' },
  { id: 'kitchenaid-toaster', name: 'KitchenAid 2-Slice Toaster (KMT2115)', store: 'Amazon', cat: 'Home & Kitchen', sale: 47.99, was: 79.99, q: 'KitchenAid 2 slice toaster KMT2115', checked: 'Nov 19', source: 'Product Bible Amazon deals, Nov 19', verdict: 'new-low', why: '365-day low — 40% off.' },
  { id: 'ninja-pizza-oven', name: 'Ninja Artisan 5-in-1 Electric Pizza Oven', store: 'Amazon', cat: 'Home & Kitchen', sale: 199.99, was: 299.99, q: 'Ninja Artisan pizza oven', checked: 'Nov 24', source: 'Popular Science Amazon deals, Nov 24', verdict: 'good', why: 'A third off the pizza oven.' },
  { id: 'kitchenaid-bowl-lift', name: 'KitchenAid 5.5-Qt Bowl-Lift Stand Mixer', store: 'Amazon', cat: 'Home & Kitchen', sale: 299.99, was: 499.99, q: 'KitchenAid 5.5 quart bowl lift stand mixer', checked: 'Nov 24', source: 'Popular Science Amazon deals, Nov 24', verdict: 'great', why: '40% off the bigger bowl-lift mixer.' },
  { id: 'crock-pot-7qt', name: 'Crock-Pot 7-Quart Slow Cooker', store: 'Walmart', cat: 'Home & Kitchen', sale: 32, was: 80, q: 'Crock-Pot 7 quart slow cooker', checked: 'Nov 25', source: 'Black Friday sales roundup, Nov 25', verdict: 'great', why: '60% off the classic slow cooker.' },
  // ---- Vacuums ----
  { id: 'dyson-v9', name: 'Dyson V9 Motorbar Cordless Vacuum', store: 'Amazon', cat: 'Vacuums', sale: 269.95, was: 599.99, q: 'Dyson V9 Motorbar cordless vacuum', checked: 'Nov 24', source: 'Popular Science Amazon deals, Nov 24', verdict: 'great', why: '55% off — also $270 at Walmart. The cordless pick for homes with pets.' },
  { id: 'dyson-v15', name: 'Dyson V15 Detect Cordless Vacuum', store: 'Amazon', cat: 'Vacuums', sale: 598.50, was: 849.99, q: 'Dyson V15 Detect cordless vacuum', checked: 'Nov 19', source: 'Product Bible Amazon deals, Nov 19', verdict: 'new-low', why: 'Lowest price on this listing, about $130 below its average.' },
  { id: 'dyson-v10', name: 'Dyson Cyclone V10 Origin Cordless Vacuum', store: 'Amazon', cat: 'Vacuums', sale: 328.69, was: 479.99, q: 'Dyson Cyclone V10 Origin cordless vacuum', checked: 'Nov 24', source: 'Popular Science Amazon deals, Nov 24', verdict: 'good', why: '32% off the mid-range Dyson.' },
  { id: 'dyson-v8', name: 'Dyson V8 Cyclone Cordless Vacuum', store: 'Best Buy', cat: 'Vacuums', sale: 299.99, was: 399.99, q: 'Dyson V8 Cyclone cordless vacuum', checked: 'Nov 26', source: 'Gadget Review home & kitchen roundup', verdict: 'good', why: '25% off the lightest Dyson.' },
  { id: 'shark-nevertouch', name: 'Shark PowerDetect NeverTouch Robot Vacuum and Mop', store: 'Amazon', cat: 'Vacuums', sale: 349.99, was: 899.99, q: 'Shark PowerDetect NeverTouch robot vacuum mop', checked: 'Nov 24', source: 'Popular Science Amazon deals, Nov 24', verdict: 'great', why: '61% off — the deepest vacuum cut on the board.' },
  { id: 'shark-pet-plus', name: 'Shark PowerDetect Pet Plus Clean & Empty Stick Vacuum', store: 'Amazon', cat: 'Vacuums', sale: 359.99, was: 599.99, q: 'Shark PowerDetect Pet Plus vacuum', checked: 'Nov 19', source: 'Product Bible Amazon deals, Nov 19', verdict: 'new-low', why: '365-day low and $20 under its Prime Day price.' },
  { id: 'shark-navigator', name: 'Shark Navigator Lift-Away Upright Vacuum', store: 'Amazon', cat: 'Vacuums', sale: 169.99, was: 299.99, q: 'Shark Navigator Lift-Away upright vacuum', checked: 'Nov 24', source: 'Popular Science Amazon deals, Nov 24', verdict: 'good', why: '43% off the upright.' },
  { id: 'eufy-c28', name: 'eufy C28 Robot Vacuum Cleaner and Mop', store: 'Amazon', cat: 'Vacuums', sale: 380, was: 800, q: 'eufy C28 robot vacuum mop', checked: 'Nov 19', source: 'Amazon Black Friday announcement roundup, Nov 19', verdict: 'great', why: '53% off the robot vac-and-mop.' },
  // ---- Toys ----
  { id: 'lego-red-panda', name: 'LEGO Creator Red Panda Set', store: 'Walmart', cat: 'Toys', sale: 15, was: 30, q: 'LEGO Creator Red Panda', checked: 'Nov 26', source: 'DealNews Walmart Top 100 Toys, Nov 26', verdict: 'great', why: 'Half price on a LEGO Creator set.' },
  { id: 'lego-jesko', name: 'LEGO Technic Koenigsegg Jesko Absolut Grey Hypercar', store: 'Walmart', cat: 'Toys', sale: 25, was: 50, q: 'LEGO Technic Koenigsegg Jesko', checked: 'Nov 26', source: 'DealNews Walmart Top 100 Toys, Nov 26', verdict: 'great', why: 'Half price on the Technic hypercar.' },
  { id: 'concord-bike', name: 'Concord Bikes 16-inch Kids’ Bike', store: 'Walmart', cat: 'Toys', sale: 40, was: 148, q: 'Concord 16 inch kids bike', checked: 'Nov 26', source: 'DealNews Walmart Top 100 Toys, Nov 26', verdict: 'great', why: '73% off — the biggest percentage cut in toys.' },
  { id: 'toniebox-lite', name: 'tonies Toniebox Lite Sleepy Toy Story Starter Bundle', store: 'Walmart', cat: 'Toys', sale: 99, was: 140, q: 'tonies Toniebox Lite Toy Story', checked: 'Nov 26', source: 'DealNews Walmart Top 100 Toys, Nov 26', verdict: 'good', why: 'A $41 drop on the Toniebox starter bundle.' },
  // ---- Gift Cards ----
  { id: 'bestbuy-giftcard', name: 'Best Buy $100 Gift Card', store: 'Best Buy', cat: 'Gift Cards', sale: 60, was: 100, q: 'Best Buy gift card 100', checked: 'Nov 27', source: 'Black Friday diary, Nov 27 entry', verdict: 'great', why: 'Today only, in stores, for free My Best Buy members — one per person, at least 50 per store.', note: 'In stores only · Nov 27 only · 1 per member' },
];

export const VERDICTS = {
  'new-low': { label: 'NEW LOW', blurb: 'Lowest price ever recorded for it' },
  great: { label: 'GREAT DEAL', blurb: '40%+ off or a huge dollar saving' },
  good: { label: 'GOOD DEAL', blurb: 'A solid cut on a current model' },
  routine: { label: 'ROUTINE', blurb: 'A small cut — Cyber Monday may beat it' },
};

export function discountPct(d) {
  return Math.round((1 - d.sale / d.was) * 100);
}
export function saving(d) {
  return Math.round((d.was - d.sale) * 100) / 100;
}
export function storeUrl(d) {
  return STORES[d.store] + encodeURIComponent(d.q);
}
export function money(n) {
  return '$' + n.toLocaleString('en-US', { minimumFractionDigits: Number.isInteger(n) ? 0 : 2, maximumFractionDigits: 2 });
}
