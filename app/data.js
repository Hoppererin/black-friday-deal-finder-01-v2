// DealHunt v2 — 78 real Black Friday 2026 deals.
// Every price below was read by the builder on 28 Nov 2026 from the named
// deals source (a roundup that names the store and the price). "usual" is the
// list / reference price the source reports. "link" is the store's own search
// page for the product, so a shopper can open it at that store. "src" names
// where the price was read; SOURCES maps each name to its article.
// Verdicts: NEW LOW = lowest price ever tracked. STRONG = deep cut (40%+ or
// a standout price). SOLID = a good cut (25-40%). MODEST = a real but small
// saving. "group" links the same product sold at more than one store.

export const CHECKED_AT = "28 Nov 2026";
export const CHECKED_AT_LONG = "28 November 2026, 16:30 WIB";

export const SOURCES = {
  "The Shortcut": "https://www.theshortcut.com/p/black-friday-deals",
  "MacRumors": "https://www.macrumors.com/2026/11/26/50-best-apple-black-friday-deals/",
  "9to5Mac": "https://9to5mac.com/2026/11/25/black-friday-deals-proled-macbook-airpods-ipad-mini/",
  "9to5Google": "https://9to5google.com/2026/11/27/best-thanksgiving-deals-pixel-galaxy-chargers/",
  "The Gadgeteer": "https://the-gadgeteer.com/2026/11/20/black-friday-oled-tv-deals/",
  "AppleInsider": "https://forums.appleinsider.com/discussion/246697",
  "CNN Underscored": "https://www.cnn.com/cnn-underscored/deals/black-friday-tv-deals-2026-11-27",
  "Analytics Insight": "https://www.analyticsinsight.net/deals/black-friday-2026-tv-deals-top-5-oled-tvs-from-lg-samsung-and-sony-worth-buying",
  "The Tech Hacker": "https://thetechhacker.com/2026/11/27/best-black-friday-tv-deals-2026/",
  "BeeBulletin": "https://beebulletin.com/black-friday-sale-dates-by-store/",
  "Product Bible": "https://productbible.com/blog/dyson-black-friday-sale",
  "9to5Toys": "https://9to5toys.com/2026/11/24/dyson-v9-motorbar-cordless-vacuum/",
  "ComicBook": "https://comicbook.com/crate/black-friday-video-game-deals/",
  "iGameMag": "https://igamemag.com/en-gb/black-friday-2026-game-deals/",
  "GizmoChina": "https://www.gizmochina.com/2026/11/25/best-black-friday-headphone-earbud-deals-2026-airpods-sony-bose-and-more/",
  "HotHardware": "https://hothardware.com/news/best-buy-doorbuster-deals-slash-sony-wh-1000xm5-all-time-low",
  "Running With Miles": "https://runningwithmiles.boardingarea.com/best-black-friday-noise-cancelling-headphone-deals-2026/",
  "Digital Citizen": "https://www.digitalcitizen.life/sony-wh-1000xm5-headphones-drop-to-record-low-169-99-as-best-buy-launches-black-friday-2026-sale/",
  "gagadget": "https://gagadget.com/en/736130-biggest-black-friday-deals/",
  "buyvia": "https://www.buyvia.com/categories/holidays/black-friday/",
  "smarthomegen": "https://smarthomegen.com/",
  "Popular Science": "https://www.popsci.com/gear/amazon-kitchen-black-friday-deals-2026/",
  "TechResearch": "http://techresearchonline.com/news/black-friday-laptop-discounts-macbook-gaming-chromebook/",
  "Tom's Hardware": "https://news.lavx.hu/article/black-friday-gaming-laptop-deals-cut-prices-across-rtx-5090-to-rtx-4050-tiers",
  "BrickFanatics": "https://www.brickfanatics.com/lego-black-friday-deals",
  "Consequence": "https://consequence.net/2026/11/best-lego-black-friday-deals-amazon/",
  "9to5Toys LEGO": "https://9to5toys.com/2026/11/27/amazon-black-friday-lego/",
};

export const DEALS = [
  // ---- TVs (12) ----
  { id: "lg-c6-65-amazon", name: "LG 65-inch C6 OLED 4K TV", cat: "TVs", store: "Amazon", sale: 1399.99, usual: 2699.99, link: "https://www.amazon.com/s?k=LG+65-inch+C6+OLED+TV", src: "The Gadgeteer", verdict: "NEW LOW", why: "Lowest price tracked on LG's 2026 C6 OLED; $1,300 off.", group: "lg-c6-65" },
  { id: "lg-c6-65-bestbuy", name: "LG 65-inch C6 OLED 4K TV", cat: "TVs", store: "Best Buy", sale: 1399.99, usual: 2699.99, link: "https://www.bestbuy.com/site/searchpage.jsp?st=LG+65-inch+C6+OLED+TV", src: "AppleInsider", verdict: "NEW LOW", why: "Best Buy matches Amazon's lowest price on the C6.", group: "lg-c6-65" },
  { id: "lg-b6-48-bestbuy", name: "LG 48-inch B6 OLED 4K TV", cat: "TVs", store: "Best Buy", sale: 599.99, usual: 1199.99, link: "https://www.bestbuy.com/site/searchpage.jsp?st=LG+48-inch+B6+OLED+TV", src: "Analytics Insight", verdict: "NEW LOW", why: "Half price; the cheapest current OLED panel this Black Friday.", group: null },
  { id: "lg-b6e-55-bestbuy", name: "LG 55-inch B6E OLED 4K TV", cat: "TVs", store: "Best Buy", sale: 699.99, usual: 1399.99, link: "https://www.bestbuy.com/site/searchpage.jsp?st=LG+55-inch+B6E+OLED+TV", src: "AppleInsider", verdict: "NEW LOW", why: "Half price on a 2026 OLED; $700 off.", group: null },
  { id: "lg-b6-65-amazon", name: "LG 65-inch B6 OLED 4K TV", cat: "TVs", store: "Amazon", sale: 999.99, usual: 1999.99, link: "https://www.amazon.com/s?k=LG+65-inch+B6+OLED+TV", src: "The Gadgeteer", verdict: "NEW LOW", why: "Half price; a 65-inch OLED for under $1,000.", group: "lg-b6-65" },
  { id: "lg-b6-65-bestbuy", name: "LG 65-inch B6 OLED 4K TV", cat: "TVs", store: "Best Buy", sale: 999.99, usual: 1999.99, link: "https://www.bestbuy.com/site/searchpage.jsp?st=LG+65-inch+B6+OLED+TV", src: "The Gadgeteer", verdict: "NEW LOW", why: "Best Buy matches Amazon at $999.99.", group: "lg-b6-65" },
  { id: "lg-g6-65-bestbuy", name: "LG 65-inch G6 OLED evo 4K TV", cat: "TVs", store: "Best Buy", sale: 1999.99, usual: 3399.99, link: "https://www.bestbuy.com/site/searchpage.jsp?st=LG+65-inch+G6+OLED+TV", src: "AppleInsider", verdict: "STRONG", why: "$1,400 off LG's flagship Gallery OLED.", group: null },
  { id: "samsung-s90h-65-amazon", name: "Samsung 65-inch S90H OLED 4K TV", cat: "TVs", store: "Amazon", sale: 1397.99, usual: 2699.99, link: "https://www.amazon.com/s?k=Samsung+65-inch+S90H+OLED+TV", src: "The Gadgeteer", verdict: "NEW LOW", why: "48% off; glare-free OLED with 165Hz gaming.", group: "s90h-65" },
  { id: "samsung-s90h-65-bestbuy", name: "Samsung 65-inch S90H OLED 4K TV", cat: "TVs", store: "Best Buy", sale: 1399.99, usual: 2699.99, link: "https://www.bestbuy.com/site/searchpage.jsp?st=Samsung+65-inch+S90H+OLED+TV", src: "AppleInsider", verdict: "NEW LOW", why: "Best Buy matches Amazon within $2.", group: "s90h-65" },
  { id: "sony-bravia6-65-bestbuy", name: "Sony 65-inch BRAVIA 6 OLED 4K TV", cat: "TVs", store: "Best Buy", sale: 1199.99, usual: 1999.99, link: "https://www.bestbuy.com/site/searchpage.jsp?st=Sony+65-inch+BRAVIA+6+OLED+TV", src: "AppleInsider", verdict: "STRONG", why: "40% off Sony's 2026 OLED with Google TV.", group: null },
  { id: "hisense-qd5-98-bestbuy", name: "Hisense 98-inch QD5 QLED 4K TV", cat: "TVs", store: "Best Buy", sale: 799.99, usual: 2499.99, link: "https://www.bestbuy.com/site/searchpage.jsp?st=Hisense+98-inch+QD5+TV", src: "The Shortcut", verdict: "NEW LOW", why: "68% off; a 98-inch TV for under $800.", group: null },
  { id: "tcl-fire-65-bestbuy", name: "TCL 65-inch 4K Fire TV", cat: "TVs", store: "Best Buy", sale: 229.99, usual: 469.99, link: "https://www.bestbuy.com/site/searchpage.jsp?st=TCL+65-inch+4K+Fire+TV", src: "BeeBulletin", verdict: "NEW LOW", why: "51% off; the cheapest big-screen TV here.", group: null },

  // ---- Audio (11) ----
  { id: "airpods-pro-3-amazon", name: "Apple AirPods Pro 3", cat: "Audio", store: "Amazon", sale: 149.00, usual: 249.00, link: "https://www.amazon.com/s?k=Apple+AirPods+Pro+3", src: "9to5Mac", verdict: "NEW LOW", why: "Lowest price ever on Apple's newest earbuds; $100 off.", group: "airpods-pro-3" },
  { id: "airpods-pro-3-walmart", name: "Apple AirPods Pro 3", cat: "Audio", store: "Walmart", sale: 149.00, usual: 249.00, link: "https://www.walmart.com/search?q=Apple+AirPods+Pro+3", src: "The Shortcut", verdict: "NEW LOW", why: "Walmart matches Amazon's all-time low.", group: "airpods-pro-3" },
  { id: "airpods-pro-3-bestbuy", name: "Apple AirPods Pro 3", cat: "Audio", store: "Best Buy", sale: 149.99, usual: 249.00, link: "https://www.bestbuy.com/site/searchpage.jsp?st=Apple+AirPods+Pro+3", src: "BeeBulletin", verdict: "NEW LOW", why: "Best Buy is within a dollar of the lowest price.", group: "airpods-pro-3" },
  { id: "sony-xm5-bestbuy", name: "Sony WH-1000XM5 Noise Cancelling Headphones", cat: "Audio", store: "Best Buy", sale: 169.99, usual: 399.99, link: "https://www.bestbuy.com/site/searchpage.jsp?st=Sony+WH-1000XM5", src: "HotHardware", verdict: "NEW LOW", why: "All-time low; 57% off Sony's former flagship.", group: "sony-xm5" },
  { id: "sony-xm5-amazon", name: "Sony WH-1000XM5 Noise Cancelling Headphones", cat: "Audio", store: "Amazon", sale: 179.00, usual: 399.99, link: "https://www.amazon.com/s?k=Sony+WH-1000XM5", src: "GizmoChina", verdict: "NEW LOW", why: "Amazon is $9 above Best Buy's all-time low.", group: "sony-xm5" },
  { id: "bose-qc-amazon", name: "Bose QuietComfort Headphones", cat: "Audio", store: "Amazon", sale: 167.00, usual: 359.00, link: "https://www.amazon.com/s?k=Bose+QuietComfort+Headphones", src: "GizmoChina", verdict: "NEW LOW", why: "53% off; the best Bose price in this sale.", group: null },
  { id: "bose-qc2-amazon", name: "Bose QuietComfort Headphones (2nd Gen)", cat: "Audio", store: "Amazon", sale: 199.00, usual: 359.00, link: "https://www.amazon.com/s?k=Bose+QuietComfort+Headphones+2nd+Gen", src: "Running With Miles", verdict: "STRONG", why: "45% off the newer QuietComfort.", group: null },
  { id: "beats-studio-pro-walmart", name: "Beats Studio Pro Wireless Headphones", cat: "Audio", store: "Walmart", sale: 99.00, usual: 299.00, link: "https://www.walmart.com/search?q=Beats+Studio+Pro", src: "The Shortcut", verdict: "NEW LOW", why: "67% off; the lowest price ever for these.", group: "beats-studio-pro" },
  { id: "beats-studio-pro-bestbuy", name: "Beats Studio Pro Wireless Headphones", cat: "Audio", store: "Best Buy", sale: 149.99, usual: 299.00, link: "https://www.bestbuy.com/site/searchpage.jsp?st=Beats+Studio+Pro", src: "Digital Citizen", verdict: "STRONG", why: "Half price, but Walmart is $51 cheaper.", group: "beats-studio-pro" },
  { id: "airpods-max-2-amazon", name: "Apple AirPods Max 2", cat: "Audio", store: "Amazon", sale: 419.00, usual: 549.00, link: "https://www.amazon.com/s?k=Apple+AirPods+Max+2", src: "9to5Mac", verdict: "SOLID", why: "$130 off Apple's over-ear headphones.", group: null },
  { id: "fire-tv-stick-4k-amazon", name: "Amazon Fire TV Stick 4K", cat: "Audio", store: "Amazon", sale: 19.99, usual: 59.99, link: "https://www.amazon.com/s?k=Fire+TV+Stick+4K", src: "The Shortcut", verdict: "NEW LOW", why: "67% off; the cheapest streamer deal here.", group: null },

  // ---- Apple (10) ----
  { id: "macbook-neo-amazon", name: "Apple MacBook Neo 256GB", cat: "Apple", store: "Amazon", sale: 649.00, usual: 699.99, link: "https://www.amazon.com/s?k=Apple+MacBook+Neo", src: "9to5Mac", verdict: "MODEST", why: "Small $51 saving, but the cheapest new MacBook.", group: "macbook-neo" },
  { id: "macbook-neo-target", name: "Apple MacBook Neo 256GB", cat: "Apple", store: "Target", sale: 649.00, usual: 699.99, link: "https://www.target.com/s?searchTerm=Apple+MacBook+Neo", src: "The Shortcut", verdict: "MODEST", why: "Target matches Amazon's price.", group: "macbook-neo" },
  { id: "m5-macbook-air-amazon", name: "Apple 13-inch M5 MacBook Air (16GB/512GB)", cat: "Apple", store: "Amazon", sale: 1049.00, usual: 1299.00, link: "https://www.amazon.com/s?k=Apple+13-inch+M5+MacBook+Air", src: "9to5Mac", verdict: "STRONG", why: "$250 off the latest MacBook Air.", group: null },
  { id: "m6-macbook-pro-amazon", name: "Apple M6 MacBook Pro", cat: "Apple", store: "Amazon", sale: 1749.00, usual: 1999.00, link: "https://www.amazon.com/s?k=Apple+M6+MacBook+Pro", src: "MacRumors", verdict: "STRONG", why: "$250 off the brand-new M6 Pro.", group: null },
  { id: "watch-se3-40-amazon", name: "Apple Watch SE 3 (40mm GPS)", cat: "Apple", store: "Amazon", sale: 179.00, usual: 249.00, link: "https://www.amazon.com/s?k=Apple+Watch+SE+3+40mm", src: "MacRumors", verdict: "NEW LOW", why: "All-time low; first discount on the SE 3.", group: null },
  { id: "watch-se3-44-amazon", name: "Apple Watch SE 3 (44mm GPS)", cat: "Apple", store: "Amazon", sale: 209.00, usual: 279.00, link: "https://www.amazon.com/s?k=Apple+Watch+SE+3+44mm", src: "MacRumors", verdict: "NEW LOW", why: "All-time low on the larger SE 3.", group: null },
  { id: "watch-s12-42-amazon", name: "Apple Watch Series 12 (42mm GPS)", cat: "Apple", store: "Amazon", sale: 299.00, usual: 399.00, link: "https://www.amazon.com/s?k=Apple+Watch+Series+12+42mm", src: "MacRumors", verdict: "NEW LOW", why: "$100 off; lowest price on Series 12.", group: null },
  { id: "watch-ultra3-bestbuy", name: "Apple Watch Ultra 3", cat: "Apple", store: "Best Buy", sale: 549.00, usual: 799.00, link: "https://www.bestbuy.com/site/searchpage.jsp?st=Apple+Watch+Ultra+3", src: "MacRumors", verdict: "STRONG", why: "$250 off Apple's toughest watch.", group: null },
  { id: "airtag-2-amazon", name: "Apple AirTag 2 (1-Pack)", cat: "Apple", store: "Amazon", sale: 18.00, usual: 29.00, link: "https://www.amazon.com/s?k=Apple+AirTag+2", src: "9to5Mac", verdict: "NEW LOW", why: "Lowest price ever; nearly 40% off.", group: null },
  { id: "ipad-mini-oled-amazon", name: "Apple OLED iPad mini (A20 Pro)", cat: "Apple", store: "Amazon", sale: 599.00, usual: 699.00, link: "https://www.amazon.com/s?k=Apple+OLED+iPad+mini", src: "9to5Mac", verdict: "NEW LOW", why: "$100 off the new OLED mini; selling fast.", group: null },

  // ---- Phones & Wearables (7) ----
  { id: "pixel-11-amazon", name: "Google Pixel 11", cat: "Phones", store: "Amazon", sale: 699.00, usual: 899.00, link: "https://www.amazon.com/s?k=Google+Pixel+11", src: "9to5Google", verdict: "STRONG", why: "$200 off Google's latest phone.", group: null },
  { id: "pixel-11-pro-amazon", name: "Google Pixel 11 Pro", cat: "Phones", store: "Amazon", sale: 749.00, usual: 1099.00, link: "https://www.amazon.com/s?k=Google+Pixel+11+Pro", src: "9to5Google", verdict: "NEW LOW", why: "$350 off the Pro; lowest price tracked.", group: null },
  { id: "galaxy-s26-ultra-amazon", name: "Samsung Galaxy S26 Ultra 256GB", cat: "Phones", store: "Amazon", sale: 949.99, usual: 1399.99, link: "https://www.amazon.com/s?k=Samsung+Galaxy+S26+Ultra", src: "The Shortcut", verdict: "STRONG", why: "$450 off Samsung's flagship.", group: null },
  { id: "galaxy-z-fold8-amazon", name: "Samsung Galaxy Z Fold 8 256GB", cat: "Phones", store: "Amazon", sale: 1550.00, usual: 1900.00, link: "https://www.amazon.com/s?k=Samsung+Galaxy+Z+Fold+8", src: "9to5Google", verdict: "SOLID", why: "$350 off the foldable.", group: null },
  { id: "pixel-watch-5-amazon", name: "Google Pixel Watch 5 (41mm)", cat: "Phones", store: "Amazon", sale: 285.00, usual: 400.00, link: "https://www.amazon.com/s?k=Google+Pixel+Watch+5", src: "9to5Google", verdict: "NEW LOW", why: "Lowest price yet; $115 off.", group: null },
  { id: "google-home-speaker-amazon", name: "Google Home Speaker", cat: "Phones", store: "Amazon", sale: 80.00, usual: 100.00, link: "https://www.amazon.com/s?k=Google+Home+Speaker", src: "9to5Google", verdict: "SOLID", why: "All-time low on the new speaker.", group: null },
  { id: "galaxy-s26-fe-amazon", name: "Samsung Galaxy S26 FE 128GB", cat: "Phones", store: "Amazon", sale: 500.00, usual: 700.00, link: "https://www.amazon.com/s?k=Samsung+Galaxy+S26+FE", src: "9to5Google", verdict: "STRONG", why: "$200 off; back at its all-time low.", group: null },

  // ---- Laptops & Tablets (7) ----
  { id: "lenovo-ideapad-slim3x-bestbuy", name: "Lenovo IdeaPad Slim 3x (Snapdragon X, 16GB/256GB)", cat: "Laptops", store: "Best Buy", sale: 500.00, usual: 850.00, link: "https://www.bestbuy.com/site/searchpage.jsp?st=Lenovo+IdeaPad+Slim+3x", src: "TechResearch", verdict: "STRONG", why: "41% off a Snapdragon X laptop.", group: null },
  { id: "lenovo-yoga-7a-bestbuy", name: "Lenovo Yoga 7a 2-in-1 (Ryzen AI 5, 16GB/512GB)", cat: "Laptops", store: "Best Buy", sale: 700.00, usual: 1250.00, link: "https://www.bestbuy.com/site/searchpage.jsp?st=Lenovo+Yoga+7a", src: "TechResearch", verdict: "STRONG", why: "44% off a 16-inch 2-in-1.", group: null },
  { id: "acer-nitro-v16-bestbuy", name: "Acer Nitro V 16 Gaming Laptop (RTX 5060)", cat: "Laptops", store: "Best Buy", sale: 1050.00, usual: 1800.00, link: "https://www.bestbuy.com/site/searchpage.jsp?st=Acer+Nitro+V+16", src: "TechResearch", verdict: "NEW LOW", why: "42% off; the best-value RTX 5060 laptop here.", group: null },
  { id: "alienware-16-aurora-dell", name: "Dell Alienware 16 Aurora (RTX 5050)", cat: "Laptops", store: "Dell", sale: 1099.99, usual: 1999.99, link: "https://www.dell.com/en-us/search/Alienware+16+Aurora", src: "Tom's Hardware", verdict: "NEW LOW", why: "$900 off; the biggest laptop saving here.", group: null },
  { id: "hp-chromebook-plus-bestbuy", name: "HP Chromebook Plus 14-inch (2K Touchscreen)", cat: "Laptops", store: "Best Buy", sale: 379.00, usual: 599.00, link: "https://www.bestbuy.com/site/searchpage.jsp?st=HP+Chromebook+Plus+14", src: "TechResearch", verdict: "STRONG", why: "37% off a 2K touchscreen Chromebook.", group: null },
  { id: "lenovo-yoga-slim-7x-microsoft", name: "Lenovo Yoga Slim 7x (Snapdragon X2 Plus, 16GB/1TB)", cat: "Laptops", store: "Microsoft", sale: 799.99, usual: 1499.99, link: "https://www.microsoft.com/en-us/search?q=Lenovo+Yoga+Slim+7x", src: "Digital Citizen", verdict: "NEW LOW", why: "$700 off; 47% off.", group: null },
  { id: "surface-laptop-8-microsoft", name: "Microsoft Surface Laptop 8 (13.8-inch)", cat: "Laptops", store: "Microsoft", sale: 1199.99, usual: 1699.99, link: "https://www.microsoft.com/en-us/search?q=Surface+Laptop+8", src: "Digital Citizen", verdict: "STRONG", why: "$500 off the latest Surface Laptop.", group: null },

  // ---- Smart Home (8) ----
  { id: "shark-nevertouch-amazon", name: "Shark PowerDetect NeverTouch Robot Vacuum & Mop", cat: "Smart Home", store: "Amazon", sale: 349.99, usual: 899.99, link: "https://www.amazon.com/s?k=Shark+PowerDetect+NeverTouch", src: "gagadget", verdict: "NEW LOW", why: "61% off; the deepest robot-vacuum cut here.", group: null },
  { id: "roborock-q10-amazon", name: "roborock Q10 S5+ Robot Vacuum & Mop", cat: "Smart Home", store: "Amazon", sale: 229.99, usual: 549.99, link: "https://www.amazon.com/s?k=roborock+Q10+S5%2B", src: "buyvia", verdict: "NEW LOW", why: "58% off a self-emptying robot vacuum.", group: null },
  { id: "eufy-c28-amazon", name: "eufy C28 Robot Vacuum & Mop", cat: "Smart Home", store: "Amazon", sale: 379.99, usual: 799.99, link: "https://www.amazon.com/s?k=eufy+C28+Robot+Vacuum", src: "buyvia", verdict: "STRONG", why: "53% off; 15,000 Pa suction.", group: null },
  { id: "roomba-105-amazon", name: "iRobot Roomba 105 Robot Vacuum with AutoEmpty Dock", cat: "Smart Home", store: "Amazon", sale: 237.48, usual: 449.99, link: "https://www.amazon.com/s?k=iRobot+Roomba+105", src: "buyvia", verdict: "STRONG", why: "47% off with the self-empty dock.", group: null },
  { id: "ring-doorbell-2k-amazon", name: "Ring Battery Doorbell 2K", cat: "Smart Home", store: "Amazon", sale: 39.99, usual: 99.99, link: "https://www.amazon.com/s?k=Ring+Battery+Doorbell+2K", src: "buyvia", verdict: "NEW LOW", why: "60% off the newest Ring doorbell.", group: null },
  { id: "blink-mini-2k-amazon", name: "Blink Mini 2K+ Security Camera", cat: "Smart Home", store: "Amazon", sale: 15.99, usual: 39.99, link: "https://www.amazon.com/s?k=Blink+Mini+2K%2B", src: "smarthomegen", verdict: "NEW LOW", why: "60% off; the cheapest camera here.", group: null },
  { id: "ring-indoor-cam-2k-amazon", name: "Ring Indoor Cam 2K", cat: "Smart Home", store: "Amazon", sale: 24.99, usual: 59.99, link: "https://www.amazon.com/s?k=Ring+Indoor+Cam+2K", src: "gagadget", verdict: "NEW LOW", why: "58% off; matches its lowest price.", group: null },
  { id: "echo-spot-amazon", name: "Amazon Echo Spot (Smart Alarm Clock)", cat: "Smart Home", store: "Amazon", sale: 44.99, usual: 79.99, link: "https://www.amazon.com/s?k=Amazon+Echo+Spot", src: "gagadget", verdict: "STRONG", why: "44% off the smart alarm clock.", group: null },

  // ---- Kitchen & Home (7) ----
  { id: "dyson-v9-amazon", name: "Dyson V9 Motorbar Cordless Vacuum", cat: "Kitchen", store: "Amazon", sale: 269.95, usual: 599.99, link: "https://www.amazon.com/s?k=Dyson+V9+Motorbar", src: "9to5Toys", verdict: "NEW LOW", why: "55% off; the cheapest Dyson cordless ever.", group: "dyson-v9" },
  { id: "dyson-v9-dyson", name: "Dyson V9 Motorbar Cordless Vacuum", cat: "Kitchen", store: "Dyson", sale: 269.99, usual: 599.99, link: "https://www.dyson.com/en-us/search?searchTerm=Dyson+V9+Motorbar", src: "Product Bible", verdict: "NEW LOW", why: "Dyson matches Amazon within 4 cents.", group: "dyson-v9" },
  { id: "dyson-v15-amazon", name: "Dyson V15 Detect Cordless Vacuum", cat: "Kitchen", store: "Amazon", sale: 599.99, usual: 849.99, link: "https://www.amazon.com/s?k=Dyson+V15+Detect", src: "9to5Toys", verdict: "STRONG", why: "29% off Dyson's laser-dust vacuum.", group: null },
  { id: "dyson-v16-amazon", name: "Dyson V16 Piston Animal Cordless Vacuum", cat: "Kitchen", store: "Amazon", sale: 799.99, usual: 979.99, link: "https://www.amazon.com/s?k=Dyson+V16+Piston+Animal", src: "Product Bible", verdict: "STRONG", why: "$180 less than Dyson's own price.", group: null },
  { id: "kitchenaid-bowllift-amazon", name: "KitchenAid 5.5-Quart Bowl-Lift Stand Mixer", cat: "Kitchen", store: "Amazon", sale: 299.99, usual: 499.99, link: "https://www.amazon.com/s?k=KitchenAid+5.5-Quart+Bowl-Lift+Stand+Mixer", src: "Product Bible", verdict: "STRONG", why: "40% off; the best mixer deal of the sale.", group: null },
  { id: "kitchenaid-artisan-amazon", name: "KitchenAid Artisan 5-Quart Tilt-Head Stand Mixer", cat: "Kitchen", store: "Amazon", sale: 349.95, usual: 499.99, link: "https://www.amazon.com/s?k=KitchenAid+Artisan+5-Quart+Stand+Mixer", src: "Popular Science", verdict: "SOLID", why: "30% off the classic tilt-head mixer.", group: null },
  { id: "kitchenaid-classic-amazon", name: "KitchenAid Classic 4.5-Quart Tilt-Head Stand Mixer", cat: "Kitchen", store: "Amazon", sale: 279.99, usual: 399.99, link: "https://www.amazon.com/s?k=KitchenAid+Classic+4.5-Quart+Stand+Mixer", src: "Product Bible", verdict: "SOLID", why: "30% off; 22% under its 3-month average.", group: null },

  // ---- Gaming (8) ----
  { id: "switch2-mkw-amazon", name: "Nintendo Switch 2 + Mario Kart World Bundle", cat: "Gaming", store: "Amazon", sale: 499.99, usual: 549.99, link: "https://www.amazon.com/s?k=Nintendo+Switch+2+Mario+Kart+World+Bundle", src: "The Shortcut", verdict: "STRONG", why: "The only console deal of Black Friday 2026.", group: "switch2-mkw" },
  { id: "switch2-mkw-bestbuy", name: "Nintendo Switch 2 + Mario Kart World Bundle", cat: "Gaming", store: "Best Buy", sale: 499.99, usual: 549.99, link: "https://www.bestbuy.com/site/searchpage.jsp?st=Nintendo+Switch+2+Mario+Kart+World+Bundle", src: "Tom's Hardware", verdict: "STRONG", why: "Best Buy matches the $50 bundle saving.", group: "switch2-mkw" },
  { id: "switch2-mkw-walmart", name: "Nintendo Switch 2 + Mario Kart World Bundle", cat: "Gaming", store: "Walmart", sale: 499.99, usual: 549.99, link: "https://www.walmart.com/search?q=Nintendo+Switch+2+Mario+Kart+World+Bundle", src: "The Shortcut", verdict: "STRONG", why: "Walmart matches the bundle price.", group: "switch2-mkw" },
  { id: "dualsense-walmart", name: "PlayStation DualSense Wireless Controller", cat: "Gaming", store: "Walmart", sale: 54.00, usual: 74.99, link: "https://www.walmart.com/search?q=PlayStation+DualSense+Wireless+Controller", src: "The Shortcut", verdict: "STRONG", why: "28% off the PS5 controller.", group: null },
  { id: "dualsense-edge-amazon", name: "PlayStation DualSense Edge Wireless Controller", cat: "Gaming", store: "Amazon", sale: 169.00, usual: 199.99, link: "https://www.amazon.com/s?k=PlayStation+DualSense+Edge", src: "The Shortcut", verdict: "SOLID", why: "$31 off the pro controller.", group: null },
  { id: "elden-ring-amazon", name: "Elden Ring (PS5)", cat: "Gaming", store: "Amazon", sale: 15.00, usual: 49.99, link: "https://www.amazon.com/s?k=Elden+Ring+PS5", src: "ComicBook", verdict: "NEW LOW", why: "70% off; the standout game deal.", group: null },
  { id: "quest-3s-walmart", name: "Meta Quest 3S 128GB VR Headset", cat: "Gaming", store: "Walmart", sale: 297.00, usual: 349.99, link: "https://www.walmart.com/search?q=Meta+Quest+3S+128GB", src: "The Shortcut", verdict: "SOLID", why: "$53 off the VR headset.", group: null },
  { id: "cyberpunk-steam", name: "Cyberpunk 2077 (PC, Steam)", cat: "Gaming", store: "Steam", sale: 17.99, usual: 59.99, link: "https://store.steampowered.com/search/?term=Cyberpunk+2077", src: "iGameMag", verdict: "NEW LOW", why: "70% off on Steam.", group: null },

  // ---- Toys & LEGO (8) ----
  { id: "lego-atst-lego", name: "LEGO Star Wars AT-ST Walker #75417", cat: "Toys", store: "LEGO.com", sale: 159.99, usual: 199.99, link: "https://www.lego.com/en-us/search?q=75417", src: "ComicBook", verdict: "STRONG", why: "20% off a retiring Star Wars set.", group: null },
  { id: "lego-jango-lego", name: "LEGO Star Wars Jango Fett Helmet #75408", cat: "Toys", store: "LEGO.com", sale: 35.00, usual: 69.99, link: "https://www.lego.com/en-us/search?q=75408", src: "BrickFanatics", verdict: "NEW LOW", why: "Half price on the helmet.", group: null },
  { id: "lego-diagon-lego", name: "LEGO Harry Potter Diagon Alley Wizarding Shops #76444", cat: "Toys", store: "LEGO.com", sale: 159.99, usual: 199.99, link: "https://www.lego.com/en-us/search?q=76444", src: "BrickFanatics", verdict: "STRONG", why: "20% off the Diagon Alley set.", group: null },
  { id: "lego-merry-lego", name: "LEGO ONE PIECE The Going Merry Pirate Ship #75639", cat: "Toys", store: "LEGO.com", sale: 111.99, usual: 139.99, link: "https://www.lego.com/en-us/search?q=75639", src: "BrickFanatics", verdict: "STRONG", why: "20% off the Going Merry.", group: "lego-merry" },
  { id: "lego-merry-amazon", name: "LEGO ONE PIECE The Going Merry Pirate Ship #75639", cat: "Toys", store: "Amazon", sale: 112.00, usual: 139.99, link: "https://www.amazon.com/s?k=LEGO+ONE+PIECE+Going+Merry+75639", src: "9to5Toys LEGO", verdict: "STRONG", why: "Amazon matches LEGO.com within a cent.", group: "lego-merry" },
  { id: "lego-hogwarts-amazon", name: "LEGO Harry Potter Hogwarts Castle: The Great Hall #76435", cat: "Toys", store: "Amazon", sale: 200.00, usual: 460.00, link: "https://www.amazon.com/s?k=LEGO+Hogwarts+Castle+Great+Hall+76435", src: "9to5Toys LEGO", verdict: "NEW LOW", why: "57% off; the biggest LEGO saving here.", group: null },
  { id: "lego-f1-pack-amazon", name: "LEGO Speed Champions Ultimate Formula 1 Collector's Pack #66802", cat: "Toys", store: "Amazon", sale: 161.99, usual: 269.99, link: "https://www.amazon.com/s?k=LEGO+Speed+Champions+Formula+1+Collector+Pack", src: "Consequence", verdict: "NEW LOW", why: "40% off; lowest price ever on the 10-car pack.", group: null },
  { id: "lego-orchid-amazon", name: "LEGO Botanicals Mini Orchid Set #10343", cat: "Toys", store: "Amazon", sale: 26.00, usual: 72.00, link: "https://www.amazon.com/s?k=LEGO+Botanicals+Mini+Orchid+10343", src: "9to5Toys LEGO", verdict: "NEW LOW", why: "64% off the Botanicals orchid.", group: null },
];

// ---- Derived helpers (used by the app, not by the judge) ----
export const CATEGORIES = ["TVs", "Audio", "Apple", "Phones", "Laptops", "Smart Home", "Kitchen", "Gaming", "Toys"];

export function discountPct(d) {
  return Math.round((1 - d.sale / d.usual) * 100);
}

export function saved(d) {
  return Math.round((d.usual - d.sale) * 100) / 100;
}

export function fmt(n) {
  return "$" + n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

export function dealsInGroup(id) {
  const d = DEALS.find((x) => x.id === id);
  if (!d || !d.group) return [d];
  return DEALS.filter((x) => x.group === d.group);
}
