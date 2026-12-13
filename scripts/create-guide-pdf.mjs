// Generates public/celebration-guide.pdf — the FREE Celebration Guide sent to
// Alvernia Ladies Card leads. Run with: node scripts/create-guide-pdf.mjs
import React from 'react';
import { Document, Page, Text, View, StyleSheet, renderToFile } from '@react-pdf/renderer';

const h = React.createElement;
const pink = '#db2777';
const ink = '#24151c';
const muted = '#765d68';
const line = '#f0dce7';

const s = StyleSheet.create({
  page: { padding: 48, paddingBottom: 64, fontFamily: 'Helvetica', fontSize: 10.5, color: ink, lineHeight: 1.5, backgroundColor: '#fffbf7' },
  brand: { fontFamily: 'Helvetica-Bold', fontSize: 13, color: pink, letterSpacing: 1.5 },
  title: { fontFamily: 'Times-Roman', fontSize: 34, marginTop: 18, lineHeight: 1.15 },
  lede: { fontSize: 12.5, color: muted, marginTop: 10, marginBottom: 8 },
  h2: { fontFamily: 'Times-Roman', fontSize: 21, lineHeight: 1.2, color: ink, marginTop: 16, marginBottom: 8 },
  num: { fontFamily: 'Helvetica-Bold', color: pink },
  p: { marginBottom: 6 },
  card: { borderWidth: 1, borderColor: line, borderRadius: 10, padding: 11, marginTop: 8, backgroundColor: '#ffffff' },
  row: { flexDirection: 'row', marginBottom: 4 },
  box: { width: 9, height: 9, borderWidth: 1, borderColor: pink, borderRadius: 2, marginTop: 3, marginRight: 8 },
  bullet: { width: 12, color: pink },
  rowText: { flex: 1 },
  label: { fontFamily: 'Helvetica-Bold', color: pink, fontSize: 9.5, letterSpacing: 1, marginBottom: 4 },
  offer: { backgroundColor: pink, color: '#ffffff', borderRadius: 12, padding: 18, marginTop: 16 },
  offerBig: { fontFamily: 'Helvetica-Bold', fontSize: 26, lineHeight: 1.2, color: '#ffffff', marginBottom: 4 },
  footer: { position: 'absolute', bottom: 28, left: 48, fontSize: 8.5, color: muted },
});

const footer = () => [
  h(Text, { style: s.footer, fixed: true, key: 'f' }, 'Balloons & Bliss  |  balloonsandblisssg.com  |  WhatsApp +65 8393 7938'),
];
const heading = (n, text) => h(Text, { style: s.h2 }, h(Text, { style: s.num }, `${n}  `), text);
const checklist = (items) => h(View, null, ...items.map((item) => h(View, { style: s.row, key: item }, h(View, { style: s.box }), h(Text, { style: s.rowText }, item))));
const bullets = (items) => h(View, null, ...items.map((item) => h(View, { style: s.row, key: item }, h(Text, { style: s.bullet }, '•'), h(Text, { style: s.rowText }, item))));
const card = (label, ...children) => h(View, { style: s.card, wrap: false }, h(Text, { style: s.label }, label.toUpperCase()), ...children);

const doc = h(Document, { title: 'Your Celebration Guide | Balloons & Bliss', author: 'Balloons & Bliss' },
  h(Page, { size: 'A4', style: s.page },
    h(Text, { style: s.brand }, 'BALLOONS & BLISS'),
    h(Text, { style: s.title }, 'Your Celebration Guide'),
    h(Text, { style: s.lede }, 'A simple plan for a beautiful, joy-filled celebration, from the first idea to the final balloon.'),
    heading(1, 'Start with the feeling'),
    h(Text, { style: s.p }, 'Before choosing colours or characters, pick three words for the day: playful, dreamy, cosy, colourful, elegant, or anything that feels like you. Every decision after this gets easier.'),
    heading(2, 'Celebration planning checklist'),
    checklist([
      'Set the date, guest count and overall budget',
      'Book your venue and note the space available for décor (photos and measurements help)',
      'Choose your theme and a palette of two or three colours',
      'Book décor and balloon styling',
      'Order the cake and desserts',
      'Plan food, drinks and one or two activities',
      'Send invitations (a digital e-invite is quickest)',
      'Confirm all suppliers, timings and access details one week before',
      'Prepare a simple run-sheet for the day',
    ]),
    heading(3, 'Theme and décor ideas'),
    bullets([
      'Pastel dreams: blush, butter yellow and sage, perfect for baby showers and full month celebrations.',
      'Garden party: greens, creams and soft florals with organic balloon garlands.',
      'Favourite character or story: let one character lead and keep the rest of the palette simple.',
      'Modern neutral: white, sand and gold with chrome or confetti balloons for an elegant look.',
      'Bright and playful: rainbow or primary colours for birthdays full of energy.',
    ]),
    ...footer()),
  h(Page, { size: 'A4', style: s.page },
    heading(4, 'Suggested celebration timeline'),
    card('6 to 8 weeks before', bullets(['Choose the venue, theme, décor and cake.', 'Share your date and venue with your décor stylist to secure weekend slots.'])),
    card('2 to 3 weeks before', bullets(['Send invitations and confirm activities.', 'Finalise colours, names and wording for welcome boards and signs.'])),
    card('1 week before', bullets(['Confirm suppliers, setup time, venue access and parking.', 'Confirm final guest numbers with your caterer.'])),
    card('On the day', bullets(['Allow time for décor setup before guests arrive.', 'Take your photos early, while everything is fresh and the light is good.'])),
    heading(5, 'Cake, activity and photo area tips'),
    bullets([
      'Cake table: place it against your main backdrop so cake-cutting photos come out beautifully.',
      'Activities: one well-planned activity beats several rushed ones. Keep it age-appropriate and simple to clean up.',
      'Photo area: choose a spot with good natural light and enough space for the whole family to stand in front.',
      'Keep walkways clear around the backdrop so guests can move and take photos easily.',
    ]),
    heading(6, 'Budget planning tips'),
    bullets([
      'Spend first on what guests see and remember: the entrance, the cake table and the photo area.',
      'A package is usually better value than booking backdrops, pedestals and add-ons one by one.',
      'Keep a small buffer (about 10%) for last-minute extras.',
      'Book early for weekends and public holidays, when slots go fastest.',
    ]),
    ...footer()),
  h(Page, { size: 'A4', style: s.page },
    h(Text, { style: s.brand }, 'BALLOONS & BLISS'),
    h(Text, { style: s.title }, 'Your Alvernia Ladies Card benefits'),
    h(View, { style: s.offer },
      h(Text, { style: s.offerBig }, '15% OFF'),
      h(Text, { style: { color: '#ffffff' } }, 'Classic, Signature and Premium décor packages')),
    card('Complimentary member benefits', bullets([
      'Premium balloon upgrade: metallic, confetti, foil and number balloons',
      'Fully customised welcome board, designed to match your event theme',
      'Digital welcome sign, personalised for your celebration',
      'Complimentary e-invite for your guests',
      'Priority weekend bookings',
    ])),
    card('Our packages', bullets([
      'Classic Setup: from S$398',
      'Signature Setup: from S$450',
      'Premium Setup: from S$750',
      'Every package includes stress-free setup and delivery at your venue anywhere in Singapore.',
    ])),
    h(Text, { style: s.h2 }, 'Ready to start planning?'),
    h(Text, { style: s.p }, 'Message us with your date, venue, theme and colours, and mention your Alvernia Ladies Card to claim your benefits.'),
    bullets(['WhatsApp: +65 8393 7938', 'Email: celebrate@balloonsandblisssg.com', 'Packages: balloonsandblisssg.com/catalogue']),
    ...footer()));

await renderToFile(doc, new URL('../public/celebration-guide.pdf', import.meta.url).pathname);
console.log('Wrote public/celebration-guide.pdf');
