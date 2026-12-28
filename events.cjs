/*
  Event and stage decoration. Photos go in photos/events/<slug>/1.jpg, 2.jpg ...
  They are shown as design ideas. When a photo is of the shop's own work, you can say so in the text.
  items = what is written under "Details needed" in the WhatsApp message
*/
const EVENTS = [
  {
    slug: "mehndi-stage", name: "Mehndi Stage Decoration", short: "Mehndi Stage",
    title: "Mehndi Stage Decoration in Gujar Khan | M Alam Decoration",
    desc: "Mehndi stage decoration in Gujar Khan and nearby: marigold, bright drapes, jhoola and floor seating ideas. Book on WhatsApp with your date.",
    tagline: "Bright drapes, marigold flowers, a jhoola for the couple and seating for the whole family.",
    paras: [
      "The mehndi is the most colourful night of the wedding, and the stage sets its mood. Yellow, orange, green and pink drapes, strings of marigold, a decorated jhoola or sofa and low seating with cushions give the family a place to sit, sing and take photos.",
      "Look through the design ideas below, pick the one closest to what you have in mind and send it to us on WhatsApp with your date and venue. Colours, flowers and seating can be discussed to suit your space and budget.",
    ],
    items: ["Stage backdrop and drapes", "Jhoola or sofa for the couple", "Marigold and fresh or artificial flowers", "Floor seating and cushions", "Lighting", "Mehndi thal table"],
  },
  {
    slug: "barat-stage", name: "Barat Stage Decoration", short: "Barat Stage",
    title: "Barat Stage Decoration in Gujar Khan | M Alam Decoration",
    desc: "Barat stage decoration in Gujar Khan and nearby: royal sofas, flower arches, drapes and lighting for homes, marquees and halls. Book on WhatsApp.",
    tagline: "A rich, traditional stage for the bride and groom on the main day.",
    paras: [
      "On the barat every photo leads back to the stage. A barat setting usually calls for deeper colours, a royal sofa, flower arrangements or an arch, layered drapes and warm lighting that flatters the bride's red or maroon dress.",
      "Tell us whether the function is at home, in a marquee or in a hall, and roughly how much space the stage has. We will confirm what can be arranged for your date.",
    ],
    items: ["Stage backdrop and drapes", "Royal sofa for bride and groom", "Flower arch or arrangements", "Stage lighting", "Entrance and walkway decoration"],
  },
  {
    slug: "walima-stage", name: "Walima Stage Decoration", short: "Walima Stage",
    title: "Walima Stage Decoration in Gujar Khan | M Alam Decoration",
    desc: "Elegant walima stage decoration in Gujar Khan and nearby: white and pastel flowers, soft drapes and fairy lights. Send your date on WhatsApp.",
    tagline: "Soft, elegant stages in ivory, pastel and floral styles.",
    paras: [
      "The walima is calmer and more formal than the nights before it, and the stage can be too. Ivory and pastel flowers, sheer white drapes, hanging lights and a light-coloured sofa keep attention on the couple and photograph well.",
      "Choose a design idea, tell us the colour of the outfits and the size of the venue, and we will suggest flowers and lighting to match.",
    ],
    items: ["White or pastel backdrop", "Sofa for bride and groom", "Flower arrangements", "Fairy lights and chandeliers", "Walkway decoration"],
  },
  {
    slug: "party-stage", name: "Party Stage Decoration", short: "Party Stage",
    title: "Party Stage & Backdrop Decoration in Gujar Khan | M Alam",
    desc: "Party stage and backdrop decoration in Gujar Khan for engagements, anniversaries and celebrations: themes, dessert tables and balloons.",
    tagline: "Themed backdrops and cake tables for engagements, anniversaries and celebrations.",
    paras: [
      "Not every celebration needs a full wedding stage. A themed backdrop with a decorated cake and sweets table is enough to make an engagement, anniversary, farewell or success party feel planned.",
      "Share the occasion, your theme colours and the number of guests. We will suggest a backdrop, table styling and balloons to go with it.",
    ],
    items: ["Themed backdrop", "Cake and sweets table styling", "Balloons and banners", "Name or message signage", "Lighting"],
  },
  {
    slug: "birthday-stage", name: "Birthday Stage Decoration", short: "Birthday Stage",
    title: "Birthday Stage Decoration in Gujar Khan | M Alam Decoration",
    desc: "Birthday stage decoration in Gujar Khan and nearby: balloon arches, themed backdrops, fairy lights and cake tables for children and adults.",
    tagline: "Balloon arches, themed backdrops and cake tables for children and grown-ups.",
    paras: [
      "A birthday stage is where the cake is cut and the photos are taken, so it is worth making it cheerful. Balloon arches, a foil Happy Birthday banner, fairy lights and a themed cake table can turn a room at home into a party venue.",
      "Tell us the name, age and favourite theme of the birthday child, or the colours you want for an adult's party, along with your date and address.",
    ],
    items: ["Balloon arch or garland", "Happy Birthday banner", "Themed backdrop", "Cake table styling", "Fairy lights"],
  },
];
EVENTS.forEach((e) => (e.file = `${e.slug}-decoration.html`));

const EVENT_FAQ = (e) => [
  [`How do I book ${e.name.toLowerCase()}?`, "Fill in the short form on this page, or tap a design. WhatsApp opens with your details written out; send it and we reply with availability and price."],
  ["Are these photos of your own events?", "The photos on this page are design ideas to help you choose a style. Tell us the one you like and we will confirm what we can arrange."],
  [`What is the price of ${e.name.toLowerCase()}?`, "It depends on the design, size of the venue, flowers and lighting, so we quote on WhatsApp after you send your details."],
  ["Can you change the colours?", "Yes, tell us your theme colours and we will confirm what is possible."],
];

module.exports = { EVENTS, EVENT_FAQ };
