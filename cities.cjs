/*
  One page per town or city within about 50 miles of Gujar Khan.
  Keep every entry genuinely different: pages that only swap the town name can be treated as spam by Google.
  picks = the services shown first on that page (slugs from content.cjs)
*/
const CITIES = [
  {
    name: "Rawalpindi", slug: "rawalpindi",
    picks: ["mehndi-thal", "nikah-plates", "gany-vermala"],
    tagline: "Mehndi thals, nikah plates and vermala from Gujar Khan for weddings in Pindi.",
    paras: [
      "Rawalpindi weddings often run across several venues, with the mehndi at home and the barat and walima in a marquee or hall. That makes the small decorated pieces worth planning early: a thal that reads well in a crowded drawing room, a nikah plate that photographs cleanly on stage, and vermala in the colours of the bridal dress.",
      "Our shop is about 45 km down the GT Road in Gujar Khan. You do not need to make the trip to choose: preview each design and colour here, then send your pick on WhatsApp. If you are passing through Gujar Khan, you are welcome to see the pieces in person first.",
    ],
    tip: "Tell us your neighbourhood (for example Saddar, Satellite Town or Adiala Road) along with the venue time, so delivery can be planned around city traffic.",
    faq: [
      ["Can you deliver to my wedding hall in Rawalpindi?", "Delivery can be arranged. Send the hall name, area and the time you need the items, and we will confirm whether it works and what it costs."],
      ["I have a mehndi and a nikah in the same week. Can I order both together?", "Yes. Send both dates and we will confirm the thal, nikah plate and matching pieces in one conversation."],
    ],
  },
  {
    name: "Islamabad", slug: "islamabad",
    picks: ["nikah-plates", "gany-vermala", "mehndi-thal"],
    tagline: "Pastel nikah plates, vermala and mehndi décor for Islamabad celebrations.",
    paras: [
      "For smaller, design-led functions such as a home nikah or a garden mehndi, one or two well-chosen pieces carry the whole look. Our nikah plates come in soft tints like blush, champagne, sage and lavender, and the mehndi thals can be previewed in emerald, teal or royal blue.",
      "M Alam Decoration is in Main Bazar, Gujar Khan, about 54 km from Islamabad in a straight line and further by road. Ordering on WhatsApp saves you the journey: share the design name, colour and date and we reply with price and availability.",
    ],
    tip: "Send your sector or housing society with your order. It helps us quote delivery accurately.",
    faq: [
      ["Can I match a nikah plate to a pastel theme?", "Yes. Preview the tints on the nikah plate designs, or send a photo of your theme colours and we will tell you the closest match."],
      ["Do you have a shop in Islamabad?", "No. Our only shop is in Gujar Khan. Islamabad customers order on WhatsApp and ask us to arrange delivery, or collect."],
    ],
  },
  {
    name: "Jhelum", slug: "jhelum",
    picks: ["ghroli-doodh-pilai", "mehndi-thal", "gany-vermala"],
    tagline: "Ghroli sets, doodh pilai glasses and mehndi thals for Jhelum families.",
    paras: [
      "Many Jhelum families keep the full set of pre-wedding customs, from the ghroli to doodh pilai. Ordering those pieces from one shop means the pots, the glass and tray and the mehndi thal can share a single colour scheme instead of being collected from different places.",
      "Jhelum is about 53 km from our shop, south along the GT Road. Look through the designs online, send the ones you like on WhatsApp and ask for a delivery quote, or collect from Main Bazar when you are travelling towards Rawalpindi.",
    ],
    tip: "List every ceremony and its date in your first message. We can then tell you what is possible for each one.",
    faq: [
      ["Can I order ghroli, thal and glass set in one colour?", "Yes. Name the colour and the designs you like and we will confirm what can be matched."],
      ["How early should Jhelum customers order?", "As soon as the date is fixed, so there is time to confirm the design and plan delivery."],
    ],
  },
  {
    name: "Chakwal", slug: "chakwal",
    picks: ["ghroli-doodh-pilai", "mehndi-thal", "nikah-plates"],
    tagline: "Traditional ghroli, mehndi thals and nikah plates for weddings in Chakwal.",
    paras: [
      "Village and family-home weddings around Chakwal tend to give the traditional pieces pride of place. Our ghroli are finished with gota work, pearl drapes and beading in maroon, green and bright festive colours, and they sit naturally beside a velvet mehndi thal.",
      "Chakwal is roughly 55 km west of Gujar Khan. Choose on the website, confirm on WhatsApp, and tell us whether you would like to collect or want us to arrange delivery to the city or your village.",
    ],
    tip: "For a village address, include a well-known landmark and a phone number that will be answered on the day.",
    faq: [
      ["Do you deliver to villages around Chakwal?", "Send the village name on WhatsApp and we will confirm whether we can deliver there for your date."],
      ["What colours are traditional for ghroli?", "Red, maroon and green with gold trim are the usual choices. Other shades can be previewed on the designs."],
    ],
  },
  {
    name: "Mirpur (AJK)", slug: "mirpur-ajk",
    picks: ["mehndi-thal", "gany-vermala", "ghroli-doodh-pilai"],
    tagline: "Wedding décor for Mirpur families, including those flying in from abroad.",
    paras: [
      "A large share of Mirpur weddings are planned around relatives visiting from the UK and elsewhere, often in a short window. You can settle designs and colours on WhatsApp before you travel, so the thal, vermala and doodh pilai set are agreed before the suitcases are unpacked.",
      "Mirpur is about 43 km from our Gujar Khan shop in a straight line, with a longer route by road. Ask us about delivery, or arrange for a family member to collect from Main Bazar.",
    ],
    tip: "If you are ordering from overseas, give us the name and number of a family member in Pakistan who can receive or collect the order.",
    faq: [
      ["Can I order from abroad for a wedding in Mirpur?", "Yes. Message our WhatsApp number with your dates and designs, and agree payment and collection with us before you travel."],
      ["Do you deliver into Azad Kashmir?", "Delivery can be arranged for Mirpur district. We confirm the charge and timing for your address on WhatsApp."],
    ],
  },
  {
    name: "Mandra", slug: "mandra",
    picks: ["mehndi-thal", "birthday-balloons", "gany-vermala"],
    tagline: "A short hop up the GT Road: wedding and birthday décor for Mandra.",
    paras: [
      "Mandra is one of the nearest towns to our shop, about 14 km north on the GT Road. It is close enough to visit in the morning, compare colours by eye and take party items such as balloons, candles and poppers home the same trip if they are in stock.",
      "For made-to-colour wedding pieces, message us first with your date. We will tell you when the order can be ready for collection or delivery.",
    ],
    tip: "Message before you set off so we can confirm the item you want is at the shop.",
    faq: [
      ["Can I pick up balloons the same day?", "Often, if they are in stock. Check on WhatsApp before you come."],
      ["How far is your shop from Mandra?", "About 14 km in a straight line, south along the GT Road to Main Bazar, Gujar Khan."],
    ],
  },
  {
    name: "Sohawa", slug: "sohawa",
    picks: ["ghroli-doodh-pilai", "mehndi-thal", "birthday-balloons"],
    tagline: "Ghroli, mehndi thals and party items for Sohawa, just south of Gujar Khan.",
    paras: [
      "Sohawa sits on the GT Road between Gujar Khan and Dina, about 18 km from our shop. Families often come to Main Bazar for wedding shopping, so it is easy to add the ghroli, thal and glass set to the same visit.",
      "If the week is too busy for another trip, send your list on WhatsApp and ask about delivery.",
    ],
    tip: "Bring a fabric sample or a photo of the outfit when you visit; it makes choosing the colour much quicker.",
    faq: [
      ["Can I see colours in person?", "Yes, visit the shop opposite Sethi Shoes in Main Bazar, Gujar Khan."],
      ["Can one order cover mehndi and barat items?", "Yes. Send the full list with dates, for example thal and ghroli for the mehndi and vermala for the barat."],
    ],
  },
  {
    name: "Kallar Syedan", slug: "kallar-syedan",
    picks: ["gany-vermala", "mehndi-thal", "nikah-plates"],
    tagline: "Vermala, gany and mehndi thals for weddings in Kallar Syedan.",
    paras: [
      "Vermala is the piece most tied to the exact day, so it needs the clearest plan. For a Kallar Syedan wedding, send us the barat date and time first, then the design: pink lotus and mogra, or red and white rose.",
      "Our shop is about 20 km away in Gujar Khan. You can collect, or ask us to arrange delivery for the thal, gany and garlands together.",
    ],
    tip: "Say when the items must reach you, not only the wedding date.",
    faq: [
      ["Can vermala and gany be matched?", "Tell us the colours you want for both and we will confirm what can be coordinated."],
      ["Is delivery available to Kallar Syedan?", "Yes, it can be arranged. The charge and time are confirmed on WhatsApp."],
    ],
  },
  {
    name: "Bewal", slug: "bewal",
    picks: ["mehndi-thal", "ghroli-doodh-pilai", "gany-vermala"],
    tagline: "Mehndi night essentials for Bewal families, from a shop in your own tehsil.",
    paras: [
      "Bewal is part of Gujar Khan tehsil, about 13 km from Main Bazar. A mehndi night here usually brings the whole family together, and a decorated thal with matching ghroli and gany gives the dholki a clear centrepiece.",
      "Relatives abroad who are helping to arrange a wedding in Bewal can choose designs from this site and send them to us, while family at home collects.",
    ],
    tip: "If several relatives are deciding, share the page link in your family group and order once you agree on the colour.",
    faq: [
      ["Can someone else collect my order?", "Yes. Tell us their name and phone number on WhatsApp."],
      ["What do I need for a mehndi night?", "Most families start with a mehndi thal, then add ghroli, gany and party items to suit the function."],
    ],
  },
  {
    name: "Daultala", slug: "daultala",
    picks: ["ghroli-doodh-pilai", "birthday-balloons", "mehndi-thal"],
    tagline: "Wedding traditions and birthday supplies for Daultala.",
    paras: [
      "Daultala, to the west of Gujar Khan city and about 17 km from our shop, shares the same wedding customs as the rest of the tehsil. Our doodh pilai sets and ghroli are popular pieces to order together before a wedding.",
      "We also keep everyday celebration items (balloons, birthday candles, snow spray and party poppers), so a birthday does not need a trip to the city.",
    ],
    tip: "Ordering party items for a village function? Send quantities, so we can set them aside.",
    faq: [
      ["Can I buy party items in bulk?", "Yes. Send the quantity on WhatsApp and we will reply with the price."],
      ["Can you deliver to Daultala?", "Delivery can be arranged; we confirm the charge and timing with each order."],
    ],
  },
  {
    name: "Rawat", slug: "rawat",
    picks: ["birthday-balloons", "mehndi-thal", "nikah-plates"],
    tagline: "Party and wedding décor for Rawat and the southern edge of Islamabad.",
    paras: [
      "Rawat is where the GT Road meets the twin cities, about 29 km north of our shop. For households in the newer housing schemes around it, a themed birthday or a home mehndi can be put together from one order: balloons, banner and candles, or a thal and nikah plate.",
      "Order on WhatsApp and ask about delivery, or collect if your route takes you south through Gujar Khan.",
    ],
    tip: "Include your housing scheme, phase and street so delivery can be quoted correctly.",
    faq: [
      ["Can you suggest a birthday theme?", "Tell us the child's age and favourite colours and we will suggest balloons and accessories."],
      ["Do you deliver to housing societies near Rawat?", "Send the society name and address and we will confirm delivery for your date."],
    ],
  },
  {
    name: "Kahuta", slug: "kahuta",
    picks: ["mehndi-thal", "gany-vermala", "birthday-balloons"],
    tagline: "Colourful mehndi thals and vermala for Kahuta weddings.",
    paras: [
      "Kahuta's hill setting means a journey to the shops takes planning, so it helps to decide from home. Every design on this site shows colour options, letting you settle the look of the mehndi before anyone gets in the car.",
      "We are about 38 km away in a straight line, reached by way of Kallar Syedan. Ask about delivery when you send your order.",
    ],
    tip: "Order early for weekend functions, leaving room for the longer road journey.",
    faq: [
      ["Can I choose without visiting?", "Yes. Preview the colours here and send the design on WhatsApp. Ask us for anything you want to know before ordering."],
      ["Do you deliver to Kahuta?", "It can be arranged. We confirm the charge and the day with you first."],
    ],
  },
  {
    name: "Taxila", slug: "taxila",
    picks: ["nikah-plates", "mehndi-thal", "ghroli-doodh-pilai"],
    tagline: "Keepsake nikah plates and mehndi décor, ordered from Gujar Khan.",
    paras: [
      "Taxila is near the far edge of the area we serve, about 71 km from our shop, on the other side of Rawalpindi. The pieces that suit ordering at this distance are the ones you plan well ahead, such as a nikah plate or frame that you will keep after the wedding.",
      "Message us with your date and design, and we will tell you honestly whether delivery to Taxila is workable in the time you have.",
    ],
    tip: "Give as much notice as you can; short-notice orders may be difficult at this distance.",
    faq: [
      ["Is Taxila too far for delivery?", "Not necessarily. Send your address and date and we will confirm before you order."],
      ["Can a nikah plate carry our names?", "Ask us with the exact spelling and date, and we will confirm whether it can be done in time."],
    ],
  },
  {
    name: "Dina", slug: "dina",
    picks: ["gany-vermala", "ghroli-doodh-pilai", "mehndi-thal"],
    tagline: "Vermala, ghroli and mehndi thals for Dina weddings.",
    paras: [
      "Dina is the GT Road junction for Mangla, Mirpur and the Rohtas side, about 37 km south of our shop. Families spread across those routes can agree on designs from the same page and send us a single order.",
      "Vermala, ghroli and thals can be chosen by colour online. Ask us whether delivery or collection makes more sense for your date.",
    ],
    tip: "If the function is outside Dina town, share the village name as well.",
    faq: [
      ["Can two families order together?", "Yes. Keep one contact person for the order and tell us which items are for which function."],
      ["How far is Dina from the shop?", "About 37 km in a straight line, north along the GT Road."],
    ],
  },
  {
    name: "Sarai Alamgir", slug: "sarai-alamgir",
    picks: ["mehndi-thal", "nikah-plates", "gany-vermala"],
    tagline: "Mehndi thals and nikah plates for Sarai Alamgir families.",
    paras: [
      "Sarai Alamgir lies just across the Jhelum river from Jhelum city, about 57 km from Gujar Khan. Couples planning a nikah and mehndi close together can coordinate both: a velvet thal for one evening and a mirror or resin nikah plate for the ceremony.",
      "Send the two designs and dates on WhatsApp and ask for a delivery quote.",
    ],
    tip: "One combined delivery is usually simpler than two, so order both functions together.",
    faq: [
      ["Can both functions be delivered together?", "Ask us. If the dates are close we will confirm whether one delivery can cover both."],
      ["How do I know the price?", "Send the design names on WhatsApp and we will reply with prices and any delivery charge."],
    ],
  },
  {
    name: "Kharian", slug: "kharian",
    picks: ["mehndi-thal", "gany-vermala", "nikah-plates"],
    tagline: "Wedding décor for Kharian, with overseas-friendly WhatsApp ordering.",
    paras: [
      "Kharian has many families with members working or settled abroad, and weddings are often arranged from a distance. A website with real designs and colours lets everyone look at the same thing and agree, wherever they are.",
      "Kharian is about 72 km from our shop, towards the limit of our 50-mile area. Please message early so we can confirm delivery or collection.",
    ],
    tip: "Name one person in Pakistan to receive the order and answer calls on the delivery day.",
    faq: [
      ["Can a relative abroad place the order?", "Yes, by WhatsApp. Confirm payment and the receiving contact with us when ordering."],
      ["Is Kharian inside your area?", "Yes, it is within about 50 miles in a straight line, though the road distance is longer."],
    ],
  },
  {
    name: "Dadyal", slug: "dadyal",
    picks: ["gany-vermala", "mehndi-thal", "birthday-balloons"],
    tagline: "Vermala, mehndi thals and party items for Dadyal celebrations.",
    paras: [
      "Dadyal, beside the Mangla reservoir in Mirpur district, sees many celebrations when family come home from abroad. Weddings, engagement parties and children's birthdays can fall within the same visit, and our range covers all three.",
      "It is about 49 km from Gujar Khan in a straight line, and further by road. Send your list and dates early and ask about delivery.",
    ],
    tip: "Put every celebration of the visit in one message so we can plan them together.",
    faq: [
      ["Can I order wedding and birthday items together?", "Yes. Send the full list and we will confirm what is available."],
      ["Do you deliver to Dadyal?", "Delivery can be arranged; we confirm whether your date and address work before you order."],
    ],
  },
  {
    name: "Chakswari", slug: "chakswari",
    picks: ["ghroli-doodh-pilai", "gany-vermala", "mehndi-thal"],
    tagline: "Doodh pilai sets, ghroli and vermala for Chakswari weddings.",
    paras: [
      "For a Chakswari wedding, the doodh pilai glass and tray and the ghroli are small items that are easy to leave until last and hard to find in a hurry. Choosing them online a few weeks ahead takes them off the list.",
      "Our shop is about 45 km away in a straight line. Order on WhatsApp and ask us how the order can reach you.",
    ],
    tip: "Soft shades such as ivory, blush and champagne work well for doodh pilai sets if your stage is pastel.",
    faq: [
      ["What comes in a doodh pilai set?", "The designs shown pair a decorated glass with a mirror tray. Ask what is included with the one you choose."],
      ["Can you deliver to Chakswari?", "Send your address and date on WhatsApp and we will confirm."],
    ],
  },
  {
    name: "Chak Beli Khan", slug: "chak-beli-khan",
    picks: ["mehndi-thal", "ghroli-doodh-pilai", "birthday-balloons"],
    tagline: "Mehndi thals, ghroli and party supplies for Chak Beli Khan.",
    paras: [
      "Chak Beli Khan is a town in the south-west of Rawalpindi district, about 37 km from our shop. For families there, settling the order by phone or WhatsApp first means a single trip to collect, with nothing left to decide at the counter.",
      "If travelling is difficult in the wedding week, ask us about delivery instead.",
    ],
    tip: "Ask us to confirm the order is ready before you travel.",
    faq: [
      ["Can I order by phone call?", "Yes, call 0317 5524224. For colour choices, a WhatsApp message with the design name is clearest."],
      ["Can I collect everything in one visit?", "Send your list early and we will tell you the day it can all be collected."],
    ],
  },
];
CITIES.forEach((c) => (c.file = `decoration-in-${c.slug}.html`));

module.exports = { CITIES };
