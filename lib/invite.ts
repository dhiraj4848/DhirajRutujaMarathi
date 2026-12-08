// Edit everything about the invite here. All values below come from the printed card.

export type Moment = { src: string; caption: string };
export type ScheduleItem = { time: string; title: string; note?: string };
export type Person = {
  honorific: string;   // "Mr." / "Ms."
  name: string;
  lineage: string[];   // family lines, in the order they should appear
  place: string;       // native place / address line
};

export const invite = {
  // Top invocation line on the card.
  invocation: "॥ श्री गणेशाय नमः ॥",
  // Monogram shown in the loader splash and hero.
  monogram: "DR",

  // Short names (used across hero, loader, footer, page title).
  groom: "धिरज",
  bride: "ऋतुजा",
  connector: "आणि",

  // Formal invitation line from the card.
  blessing:
    "With the blessings of the Almighty and our elders, we cordially invite you and your family to the wedding of",

  // Full family details for the invitation section.
  groomDetails: {
    honorific: "चि.",
    name: "धिरज",
    lineage: [
      "कै. किसन लक्ष्मण पवार यांचे नातू व",
      "श्री. सोमनाथ किसन पवार यांचे ज्येष्ठ चिरंजीव",
    ],
    place: "मु. वेदापूर (मांजरवाडी), ता. खटाव, जि. सातारा",
  } as Person,

  brideDetails: {
    honorific: "चि. सौ. कां.",
    name: "ऋतुजा",
    lineage: [
      "कै. जनार्दन बाबुराव बोधे (इनामदार) यांची नात व",
      "श्री. तुकाराम जनार्दन बोधे (इनामदार) यांची कन्या",
    ],
    place: "मु. दुघी, ता. कोरेगाव, जि. सातारा",
  } as Person,

  // Wedding start, with timezone offset: drives the countdown.
  dateISO: "2027-01-02T14:25:00+05:30",
  date: { month: "जानेवारी", day: "२", year: "२०२७", weekday: "शनिवार" },
  dateLong: "Saturday, 2nd January 2027",
  time: "2:25 PM",

  // Welcome message shown over page 2. The tail renders on its own last line.
  welcome:
    "आपली उपस्थिती हीच आमच्या आनंदाची खरी शोभा आहे. प्रेम, हास्य आणि आशीर्वादांची उधळण करत आमच्यासोबत साजरा करा —",
  welcomeTail: "आमच्या सहजीवनाच्या सुंदर प्रवासाचा शुभारंभ.",

  venue: {
    name: "राधेश्याम मंगल कार्यालय",
    address: ["कोरेगाव", "जि. सातारा", "महाराष्ट्र"],
    mapsUrl: "https://maps.google.com/?q=Radheshyam+Mangal+Karyalay+Koregaon+Satara",
    // Scan-for-directions QR shown on the venue page.
    qrImage: "/asset/LocationQr.jpeg" as string | null,
  },

  // Put your photos in /public/photos. A soft placeholder shows until they exist.
  moments: [
    { src: "/photos/1.jpg", caption: "इथूनच सुरू झाली आमची गोष्ट" },
    { src: "/photos/2.jpg", caption: "दोन मनं, एक कहाणी" },
    { src: "/photos/3.jpg", caption: "इथून सुरू होतो आयुष्यभराचा प्रवास" },
    { src: "/photos/4.jpg", caption: "साथ तुझी-माझी, आयुष्यभराची" },
    { src: "/photos/5.jpeg", caption: "मनाच्या कप्प्यात जपलेला क्षण" },
  ] as Moment[],

  // The three functions from the card, in chronological order.
  schedule: [
    { time: "२ जानेवारी · सकाळी ८:३० वा.", title: "साखरपुडा", note: "मंगल कार्यालय" },
    { time: "२ जानेवारी · सकाळी ११:२० वा.", title: "हळद", note: "मंगल कार्यालय" },
    { time: "२ जानेवारी · शुभमुहूर्त दुपारी २ वा. २५ मि.", title: "शुभविवाह", note: "राधेश्याम मंगल कार्यालय" },
  ] as ScheduleItem[],

  // Closing lines from the card.
  closing: "सहकुटुंब, सहपरिवार उपस्थित राहून वधू-वरांना शुभाशीर्वाद द्यावेत, ही नम्र विनंती.",
  family: "समस्त पवार परिवार",
};
