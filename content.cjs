/* Site settings + page copy. Edit text here, then run:  npm run build */

const SHOP = {
  name: "M Alam Decoration",
  whatsapp: "923175524224",
  phoneDisplay: "0317 5524224",
  street: "Shop No 26, Main Bazar",
  city: "Gujar Khan",
  region: "Punjab",
  postal: "45700",
  landmark: "Opposite Sethi Shoes",
  hours: "Visit the shop in Main Bazar, or message us on WhatsApp any time",
  siteUrl: "https://m-alam-decoration.vercel.app", // TEMPORARY address: replace with the live domain, then run npm run build
};
SHOP.address = `${SHOP.street}, ${SHOP.city} ${SHOP.postal}`;
SHOP.mapQuery = `M Alam Decoration, ${SHOP.street}, ${SHOP.city}, Pakistan`;

const LINKS = {
  google: "https://share.google/pjgCWKjDMagkQeYNm",
  instagram: "https://www.instagram.com/alam.Decoration/",
  tiktok: "https://www.tiktok.com/@alam_mehndi_lounge",
};

const COLOUR_GUIDE = [
  ["Maroon", "#7b1428", "Deep, traditional and bridal. Pairs beautifully with gold and ivory."],
  ["Emerald", "#0f7a4f", "Fresh and festive — a favourite for mehndi night and Eid-season functions."],
  ["Royal Blue", "#1f3f9e", "Bold and regal. Stands out against warm lighting and yellow flowers."],
  ["Rose Pink", "#d6457f", "Soft, romantic and photogenic. Works well for bridal showers and engagements."],
  ["Royal Purple", "#6b2a97", "Rich and modern; a lovely match for lavender or silver themes."],
  ["Teal", "#0e8a91", "Cool and contemporary, a refreshing change from red and gold."],
];

const STEPS = [
  ["Pick a design", "Browse the designs on this page and tap a colour dot to preview it in that shade."],
  ["Send it on WhatsApp", "Tap “Order on WhatsApp”. The design name and colour are filled in for you — just add your date."],
  ["We confirm the details", "We reply with price, availability and timing, and prepare your order for pickup from the shop or delivery."],
];

const SERVICES = [
  {
    slug: "mehndi-thal", name: "Mehndi Thal", cats: ["mehndi-thal"], hero: "mehndi-thal-1",
    title: "Mehndi Thal in Gujar Khan & Rawalpindi | M Alam Decoration",
    desc: "Decorated mehndi thals from Gujar Khan: velvet, bangle, jhoola and lettered designs in 5+ colours. Delivery to Rawalpindi, Jhelum and nearby.",
    tagline: "The centrepiece of your mehndi night — handcrafted, golden and made in the colour you choose.",
    intro: [
      "The mehndi thal is the heart of the mehndi night. Arranged with candles, henna cones, bangles, flowers and sweets, it is carried in at the start of the dholki and it is the first thing guests photograph. At M Alam Decoration in Main Bazar, Gujar Khan, we decorate mehndi thals in a wide range of styles, from classic velvet-and-gold to bright, playful designs.",
      "Our designs include velvet-lined thals with golden bowls and a floral lattice, red-and-gold bangle thals, lettered “MEHNDI” thals, jhoola (swing) thals and chatri (umbrella) thals. Every design on this page is a real piece from our shop, shown in its original colours together with colour variants you can ask for.",
      "Colour is usually the first thing a family decides. Match the thal to the bride's outfit, to the stage flowers, or to the theme of the whole function. Tap the colour dots under any design to preview it, then send your favourite to us on WhatsApp.",
      "When you message us, mention your event date so we can confirm availability and timing. If you have a reference photo of a thal you love, send it along and we will tell you how close we can get.",
    ],
    offer: [
      ["Velvet & gold thals", "Rich velvet bases, golden bowls and floral or lattice backdrops for a royal look."],
      ["Lettered MEHNDI thals", "Standing letters spelling MEHNDI over the thal — instantly recognisable and very photogenic."],
      ["Bangle & candle sets", "Bangles, candles and henna holders arranged on a bright coloured base."],
      ["Jhoola & chatri themes", "Swing and umbrella themed thals with flowers and lights for a fun, folk-style feel."],
      ["Colour matching", "Choose from 5+ colour options to match outfits, flowers and stage décor."],
      ["Matching sets", "Pair your thal with ghroli, gany and mala so the whole ceremony looks coordinated."],
    ],
    occasions: ["Mehndi night", "Dholki and music nights", "Mayun / ubtan", "Engagement and family functions"],
    colourNote: "Most mehndi thals are ordered in the colours of the bride's mehndi outfit. Emerald, maroon and royal blue are popular with gold detailing, while rose pink and teal suit smaller, modern functions.",
    faq: [
      ["How do I order a mehndi thal?", "Choose a design and colour on this page and tap “Order on WhatsApp”. The message is prepared for you; add your event date and send it. We will reply with price and availability."],
      ["Can I get a colour that is not shown?", "Yes, ask us. Send the colour or a photo of the outfit on WhatsApp and we will tell you what we can match."],
      ["Do you make thals to a custom theme?", "Send a reference photo and your idea on WhatsApp. We will let you know what is possible for your date."],
      ["How early should I order?", "As soon as your date is fixed. Early messages help us confirm availability and keep your colour and design ready."],
      ["Can I see the thal before I order?", `Yes. Visit us at ${SHOP.address}, ${SHOP.landmark.toLowerCase()}, and see designs in person.`],
      ["What is the price?", "Prices depend on size, design and colour, so we quote on WhatsApp. Send the design name and we will reply with the price."],
    ],
    related: ["ghroli-doodh-pilai", "gany-mala", "nikah-plates"],
  },
  {
    slug: "gany-mala", name: "Gany & Mala", cats: ["gany", "mala"], hero: "mala-1",
    title: "Gany & Mala (Haar) in Gujar Khan | M Alam Decoration",
    desc: "Bridal gany and mala (flower haar) garlands in Gujar Khan — lotus, rose and motia designs. Order on WhatsApp; delivery available.",
    tagline: "Flower garlands and beaded gany for the moments that matter most.",
    intro: [
      "The mala, or phoolon ka haar, is the pair of garlands the bride and groom wear and exchange at the wedding. It is a small moment that gets photographed more than almost any other, so the mala should look as beautiful as the couple. We offer mala in rose, lotus and motia styles, in soft pastel and deep traditional colours.",
      "Gany are decorated ornaments and hangings used in the pre-wedding ceremonies. Our beaded and golden gany are finished with tassels and ornamental centrepieces, and they are designed to be held, hung and photographed.",
      "Designs on this page include a pink lotus-and-motia mala and a red-and-white rose mala, plus a beaded bridal gany. Because everything is shown with colour options, you can choose what fits the bride's outfit and the groom's sherwani.",
      "A mala order is timed closely to the wedding date, so please message us early with the date and the design you like, and we will confirm what is available for that day.",
    ],
    offer: [
      ["Rose mala", "Classic red and white rose combinations, long and full for a dramatic entrance."],
      ["Lotus & motia mala", "Soft pink lotus buds with white motia — delicate, fragrant-looking and elegant."],
      ["Beaded bridal gany", "Red and gold beadwork with tassels and an ornamental centrepiece."],
      ["Colour options", "Ask for the colours that suit the bride's lehenga and the groom's outfit."],
      ["Matching accessories", "Coordinate with your thal, ghroli and nikah plate so every ceremony matches."],
      ["Gift & couple sets", "Ask about pairs and sets for the bride and groom, and for family members."],
    ],
    occasions: ["Baraat and walima mala", "Mehndi and pre-wedding ceremonies", "Engagement ring ceremony", "Welcome and stage décor"],
    colourNote: "A mala is most often chosen to contrast with the outfits: red and white with ivory, pink and white with pastel dresses. Tell us the outfit colours and we will suggest a combination.",
    faq: [
      ["Are the garlands fresh or artificial?", "Message us on WhatsApp with the design and your date and we will confirm the materials available for it."],
      ["Can I choose the colours?", "Yes. Preview colour options on each design here, or tell us the colours of the outfits and we will advise."],
      ["How early should I book mala?", "Please message as soon as your date is fixed so we can confirm availability for the day."],
      ["Do you make sets for the bride and groom together?", "Yes, the mala are made as a pair. Ask us about additional sets for family members."],
      ["Can I pick up from the shop?", `Yes, collect from ${SHOP.address}, ${SHOP.landmark.toLowerCase()}. Tell us the time you plan to come.`],
    ],
    related: ["mehndi-thal", "nikah-plates", "ghroli-doodh-pilai"],
  },
  {
    slug: "nikah-plates", name: "Nikah Plates", cats: ["nikah-plates"], hero: "nikah-plates-1",
    title: "Nikah Plates & Nikah Nama Frames, Gujar Khan | M Alam",
    desc: "Elegant nikah plates and nikah nama frames in Gujar Khan: pearl mirror, floral resin and golden frames. Delivery available.",
    tagline: "A keepsake for the most important day — elegant plates and frames for the nikah ceremony.",
    intro: [
      "The nikah is the moment a marriage begins, and the nikah plate or frame carries that moment into the years that follow. We make nikah plates in mirror, resin and acrylic styles, decorated with pearls, flowers and golden borders, to hold rings, the nikah nama or a calligraphy keepsake.",
      "Designs in our shop include a pearl-bordered mirror plate for rings, a floral nikah nama frame, a floral resin plate and a golden mirror frame. Many pieces carry calligraphy such as Quranic verses along with the couple's names and the date.",
      "Colour tints let the plate match the wedding palette: blush pink, champagne, sage mint, sky blue, lavender or royal maroon. Ask us about adding names and the date to your plate.",
      "Share your date and your idea on WhatsApp, together with the colour you like. We will tell you what can be done in time.",
    ],
    offer: [
      ["Pearl & mirror plates", "Round mirror plates with pearl borders, perfect for holding the rings."],
      ["Nikah nama frames", "Framed pieces to display the nikah details as a keepsake after the wedding."],
      ["Floral resin designs", "Dried-flower style resin plates with a soft, handmade feel."],
      ["Golden mirror frames", "A sleek mirrored finish with gold lettering and framing."],
      ["Pastel & rich colour tints", "Blush, champagne, mint, sky, lavender or maroon — to suit the wedding palette."],
      ["Names and date", "Ask about adding the couple's names and the nikah date."],
    ],
    occasions: ["Nikah ceremony", "Engagement and ring ceremony", "Anniversary and wedding gifts", "Wedding stage and photo corner"],
    colourNote: "Pastels like blush, champagne and sage are favourites for nikah plates because they photograph softly. Royal maroon and gold gives a more traditional, formal look.",
    faq: [
      ["Can the plate have our names and date?", "Ask us on WhatsApp with the names, date and the text you want. We will confirm whether it can be done in time."],
      ["What can a nikah plate hold?", "Depending on the design, rings, flowers, a small glass or a keepsake. Tell us what you want to place on it."],
      ["Can I choose the colour?", "Yes. Tap the colour dots on each design to preview the shade, then send the one you like."],
      ["Are these only for nikah?", "They also make beautiful engagement and anniversary gifts, and décor for the stage."],
      ["Where can I see them in person?", `At our shop: ${SHOP.address}, ${SHOP.landmark.toLowerCase()}.`],
    ],
    related: ["gany-mala", "ghroli-doodh-pilai", "mehndi-thal"],
  },
  {
    slug: "ghroli-doodh-pilai", name: "Ghroli & Doodh Pilai", cats: ["ghroli", "doodh-pilai-glass"], hero: "ghroli-1",
    title: "Ghroli & Doodh Pilai Glass Sets in Gujar Khan | M Alam",
    desc: "Decorated ghroli (matki) sets and doodh pilai glass & tray sets in Gujar Khan, in many colours. Order on WhatsApp; delivery available.",
    tagline: "Beautiful ghroli and doodh pilai sets for the traditions your family loves.",
    intro: [
      "Wedding ceremonies are full of small traditions, and each one deserves the right setting. The ghroli, a decorated pot used in pre-wedding rituals, and the doodh pilai glass and tray, used when the bride's side serves milk to the groom, are two of the most photographed pieces in the whole wedding.",
      "Our ghroli are decorated with pearl drapes, gota work, beading and golden trims in maroon, green and bright festive colours. The doodh pilai glass sets pair a decorated glass with a mirror tray, finished in pearls, roses and crystals.",
      "Each piece is shown in its original look with colour options so you can match the rest of your ceremony. Combine a ghroli with a mehndi thal and gany in the same colour, or choose a soft pastel doodh pilai set for a modern look.",
      "Message us with the design you like, your event date and the colour, and we will confirm availability.",
    ],
    offer: [
      ["Pearl-drape ghroli", "Maroon velvet ghroli with draped pearls and a golden lid."],
      ["Gota & beaded ghroli", "Red and green ghroli with gota work and beading in traditional style."],
      ["Ghroli sets", "Sets of matching pots in bright festive colours."],
      ["Pearl glass & tray", "Glass wrapped in pearl rings with a mirror tray and pearl edge."],
      ["Rose mirror sets", "Mirror tray with silk roses, crystals and a decorated glass."],
      ["Colour matching", "Choose colours that match your thal, gany and the rest of the décor."],
    ],
    occasions: ["Ghara / ghroli ceremony", "Mehndi night", "Doodh pilai rasam", "Gifts and bridal trousseau display"],
    colourNote: "Ghroli are traditionally red, maroon or green, with gold trim. Doodh pilai sets look best in softer tones such as ivory, blush, champagne and sage.",
    faq: [
      ["What is a ghroli?", "A ghroli is a decorated pot used in pre-wedding rituals. Ours are finished with pearls, gota and beading."],
      ["What is included in a doodh pilai set?", "The designs here show a decorated glass with a mirror tray. Ask us on WhatsApp for what comes with the set you like."],
      ["Can I change the colours?", "Yes. Preview colours on each design and tell us what you want."],
      ["Can I order several pieces together?", "Yes. Ask for a matching ghroli, thal and glass set and we will coordinate the colours."],
      ["How do I know the price?", "Send the design name on WhatsApp and we will reply with the price."],
    ],
    related: ["mehndi-thal", "nikah-plates", "gany-mala"],
  },
  {
    slug: "birthday-balloons", name: "Birthday & Balloons", cats: ["birthday-products", "balloons", "balloon-theme", "candles", "snow-spray", "party-popper"], hero: "balloon-theme-1",
    title: "Balloons & Birthday Decoration in Gujar Khan | M Alam",
    desc: "Balloons, balloon themes, birthday candles, snow spray and party poppers in Gujar Khan. One shop, delivery available.",
    tagline: "Everything for a birthday or party, from balloons and banners to poppers and snow spray.",
    intro: [
      "Birthdays, baby showers, anniversaries and surprise parties all need the same thing: a room that feels special the moment you walk in. M Alam Decoration stocks the party items that make that happen, with balloons, foil banners, candles, snow spray and party poppers all available in one place in Main Bazar, Gujar Khan.",
      "Balloons come in packs of plain colours and printed bouquets. Foil letter balloons spell out Happy Birthday, and complete balloon themes bring a whole backdrop together. Birthday candles include golden wave candles that look beautiful on any cake.",
      "For the big moment, party poppers shower the room with confetti, and snow spray adds a wintery, frosted look for photos. Pick up what you need from the shop, or message us on WhatsApp to confirm what is in stock.",
      "Planning a themed party? Tell us the theme, the colours and the age of the birthday child, and we will suggest balloons and accessories to match.",
    ],
    offer: [
      ["Latex balloons", "Packs of plain-colour balloons in many shades, plus printed balloon bouquets."],
      ["Balloon themes", "Foil letter banners and themed sets to build a complete party backdrop."],
      ["Birthday candles", "Golden wave candles and decorative candles for the cake."],
      ["Party poppers", "Confetti poppers for the cake-cutting or big announcement."],
      ["Snow spray", "Party snow spray for window, wall and photo effects."],
      ["Birthday supplies", "Ask us about other birthday items, from banners to cake accessories."],
    ],
    occasions: ["Kids' and adults' birthdays", "Baby showers and welcome parties", "Anniversaries and surprise parties", "Graduation and farewell parties"],
    colourNote: "Balloons are the easiest way to set a mood: gold and white for elegant parties, bright rainbow colours for kids, and single-colour sets for themed events.",
    faq: [
      ["What balloon colours do you have?", "We stock a range of colours. Message us on WhatsApp with the colours you need and we will confirm what is in stock."],
      ["Can you put together a theme?", "Tell us the theme, colours and age on WhatsApp. We will suggest balloons and accessories that match."],
      ["Do you sell party poppers and snow spray?", "Yes, both are available at the shop. Poppers are shown in the 20 cm size on this page."],
      ["Can I buy in bulk?", "Yes. Send the quantity you need on WhatsApp and we will tell you the price."],
      ["Can I collect from the shop?", `Yes, visit ${SHOP.address}, ${SHOP.landmark.toLowerCase()}.`],
    ],
    related: ["mehndi-thal", "ghroli-doodh-pilai", "nikah-plates"],
  },
];

/* ---------- areas served (about 50 miles / 80 km around Gujar Khan) ---------- */
const AREA_CENTRE = { lat: 33.254, lng: 73.304 }; // Gujar Khan town centre
const AREA_RADIUS_KM = 80;
// [place, approximate straight-line km from Gujar Khan]
const AREA_GROUPS = [
  {
    name: "Gujar Khan tehsil and nearby towns",
    text: "Closest to the shop. Many families here visit Main Bazar to choose a design and colour in person, then collect it or ask us to deliver.",
    places: [["Gujar Khan", 0], ["Mandra", 14], ["Bewal", 13], ["Daultala", 17], ["Sohawa", 18], ["Kallar Syedan", 20]],
  },
  {
    name: "Rawalpindi, Islamabad and the north",
    text: "For families in the twin cities and along the GT Road: choose your design online, send it on WhatsApp and ask us about delivery for your date.",
    places: [["Rawat", 29], ["Kahuta", 38], ["Rawalpindi", 45], ["Islamabad", 54], ["Taxila", 71]],
  },
  {
    name: "Jhelum, Kharian and the south-east",
    text: "Down the GT Road towards Jhelum and beyond: message early with your function date so delivery can be planned.",
    places: [["Dina", 37], ["Jhelum", 53], ["Sarai Alamgir", 57], ["Kharian", 72]],
  },
  {
    name: "Chakwal and the west",
    text: "For Chakwal and surrounding villages: tell us your village or town on WhatsApp and we will confirm whether and when we can deliver.",
    places: [["Chak Beli Khan", 37], ["Chakwal", 55]],
  },
  {
    name: "Mirpur and Azad Kashmir side",
    text: "For families in Mirpur district, including those planning a wedding from abroad: agree the design and colour on WhatsApp, then ask us about delivery.",
    places: [["Mirpur (AJK)", 43], ["Chakswari", 45], ["Dadyal", 49]],
  },
];

const AREA_FAQ = [
  ["Which areas do you serve?", "Our shop is in Main Bazar, Gujar Khan, and we serve customers within about 50 miles (80 km), including Rawalpindi, Islamabad, Jhelum, Chakwal and Mirpur (AJK)."],
  ["Do you deliver outside Gujar Khan?", "Yes, delivery can be arranged. Send us your area and event date on WhatsApp and we will confirm the delivery charge and timing."],
  ["How much is delivery?", "It depends on the distance and the size of the order, so we confirm it on WhatsApp before you place the order."],
  ["Do you have a branch in Rawalpindi or Jhelum?", `No. We have one shop, at ${SHOP.address}, ${SHOP.landmark.toLowerCase()}. Customers from other towns order on WhatsApp or visit us.`],
  ["Can I collect the order myself?", "Yes. You can collect from the shop in Main Bazar, Gujar Khan."],
];

const HOME_FAQ = [
  ["Where is M Alam Decoration?", `We are at ${SHOP.address}, ${SHOP.landmark.toLowerCase()}. You will find us in the heart of Main Bazar, Gujar Khan.`],
  ["How can I place an order?", "Choose a design on the website and tap “Order on WhatsApp”, or call 0317 5524224. We reply with the price and availability."],
  ["Can I get a design in a different colour?", "Yes. Most of our wedding designs are shown with five or more colour options, and you can ask for a custom shade."],
  ["What do you sell?", "Mehndi thals, gany, mala, nikah plates, ghroli, doodh pilai glass sets, birthday products, balloons, balloon themes, candles, snow spray and party poppers. We also do mehndi, baraat, walima, party and birthday stage decoration."],
  ["Do you deliver outside Gujar Khan?", "Yes, delivery can be arranged within about 50 miles, including Rawalpindi, Islamabad, Jhelum, Chakwal and Mirpur (AJK). Charges and timing are confirmed on WhatsApp."],
  ["Do you take orders for weddings?", "Yes. Message us as early as possible with your date so we can confirm availability."],
  ["How do I find prices?", "Prices depend on the design and colour, so we share them on WhatsApp. Send us the item you like and we will reply."],
];

const WHY = [
  ["One shop for every occasion", "From mehndi thals and nikah plates to balloons and party poppers, you can find wedding and birthday décor in one place."],
  ["Colours to match your event", "Preview 5+ colours on our designs and pick the one that suits your outfits, flowers and theme."],
  ["Handcrafted detail", "Pearls, gota, beads, velvet and mirror work — finished with the care that weddings deserve."],
  ["Easy ordering", "One tap sends your chosen design and colour to us on WhatsApp. No forms, no waiting."],
  ["A shop you can visit", `Come and see everything in person at ${SHOP.street}, ${SHOP.city}.`],
  ["Local and trusted", "Based in Main Bazar, serving Gujar Khan families for weddings, birthdays and celebrations."],
];

module.exports = { SHOP, LINKS, COLOUR_GUIDE, STEPS, SERVICES, HOME_FAQ, WHY, AREA_CENTRE, AREA_RADIUS_KM, AREA_GROUPS, AREA_FAQ };
