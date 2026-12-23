/*
  ALL THE CONTENT YOU ARE LIKELY TO CHANGE IS IN THIS FILE.

  Change the text between the quotes, save, and refresh the page.
  Keep the quotes, commas and brackets. If text contains an apostrophe, put it in "double quotes".
  Headings, your story, the work history and the questions are in index.html.
*/

const CONTENT = {
  // Your contact details. They update every button, link and message on the page.
  // Also change them near the top of index.html, where Google reads them.
  contact: {
    ownerFirstName: 'Rupesh',
    phoneShown: '647 449 1794',
    phoneNumber: '+16474491794', // country code and digits only
    email: 'ruainenterprise@gmail.com',
  },

  // The links in the black bar. "section" is the id of a section in index.html.
  menu: [
    { section: 'services', label: 'Services' },
    { section: 'how', label: 'How it works' },
    { section: 'check', label: 'Check your shop' },
    { section: 'start', label: 'Ready-made plans' },
    { section: 'all', label: 'Full list' },
    { section: 'about', label: 'About me' },
    { section: 'contact', label: 'Contact' },
  ],

  // Your main services, in the order they appear.
  //   iCan          finishes the big rolling line "I can ..."
  //   price: 0      shows "Ask for a price"
  //   monthly: true shows "a month"
  //   demo          which demo to show. Leave it out for a service that has no demo.
  //   id            a short unique name. The starter plans and the check-up use it.
  services: [
    {
      id: 'website',
      iCan: 'build your website',
      name: 'Website',
      heading: 'A website that brings people in',
      text: 'It works on a phone, shows the right hours, and helps people find you on Google.',
      includes: ['Up to 5 pages', 'Google Business Profile completed', 'Basic SEO and a 30-minute lesson'],
      price: 1200,
      monthly: false,
      demo: 'website',
    },
    {
      id: 'till',
      iCan: 'set up your till',
      name: 'Till and POS',
      heading: 'A till that just works',
      text: 'Tap a few items and take a payment. I run the same test with you before I finish.',
      includes: ['Till, printer and business email', 'Up to 3 devices', 'Guest Wi-Fi kept separate'],
      price: 900,
      monthly: false,
      demo: 'till',
    },
    {
      id: 'online',
      iCan: 'open your online store',
      name: 'Online selling',
      heading: "Sell while you're closed",
      text: 'Your products on Amazon or eBay, in an account that belongs to you.',
      includes: ['Account and shipping setup', 'Your first product listings', 'Fees explained before you start'],
      price: 600,
      monthly: false,
      demo: 'online',
    },
    {
      id: 'security',
      iCan: 'keep the thieves out',
      name: 'Security',
      heading: "A stolen password isn't enough",
      text: 'With two-step sign-in, you get the final say. Try it: sign in as the thief, then answer on the phone.',
      includes: ['Two-step sign-in and safer passwords', 'Updates and antivirus', 'A backup, tested by restoring it'],
      price: 700,
      monthly: false,
      demo: 'security',
    },
    {
      id: 'video',
      iCan: 'make your videos',
      name: 'Short videos',
      heading: 'Videos people stop for',
      text: 'I film them near me in Ontario, or edit the clips you send. Then I caption and post them for you.',
      includes: ['4 videos a month', 'Posted to 2 platforms', 'You approve each one'],
      price: 500,
      monthly: true,
      demo: 'video',
    },
    {
      id: 'care',
      iCan: 'look after it every month',
      name: 'Monthly care',
      heading: 'I keep it all running',
      text: "Here's what a month looks like. Tap any day to see what I do.",
      includes: ['Website and Google updates', '4 posts a month', '1 hour of remote help'],
      price: 250,
      monthly: true,
      demo: 'care',
    },
    {
      id: 'google',
      iCan: 'get you found on Google',
      name: 'Google and ads',
      heading: 'Get found when people search',
      text: 'Switch on each fix and watch your shop climb. I do this on your real Google listing.',
      includes: [
        'Google Business Profile and SEO',
        'Google, Facebook and Instagram ads',
        'Social media accounts set up',
      ],
      price: 0,
      monthly: false,
      demo: 'google',
    },
    {
      id: 'brand',
      iCan: 'design your logo',
      name: 'Logo and brand',
      heading: 'Look like you mean business',
      text: 'Pick a shape and colours. This is a quick sketch; yours gets drawn properly.',
      includes: ['Logo, colours and lettering', 'Cards, flyers and brochures', 'Product graphics for your shop'],
      price: 0,
      monthly: false,
      demo: 'brand',
    },
    {
      id: 'ai',
      iCan: 'answer customers with AI',
      name: 'AI helper',
      heading: 'Answer customers faster',
      text: 'AI writes the reply. You check it and press send, so nothing goes out without you.',
      includes: [
        'Reply drafts for common questions',
        'Repeat jobs done automatically',
        'Paper forms turned into spreadsheets',
      ],
      price: 0,
      monthly: false,
      demo: 'ai',
    },
    {
      id: 'reports',
      iCan: 'show you what sells',
      name: 'Sales reports',
      heading: 'Know what actually sells',
      text: 'Your till already has the answers. I turn them into one page you can read in a minute.',
      includes: [
        'Best days, hours and products',
        'Excel sheets that update themselves',
        'A simple forecast for ordering stock',
      ],
      price: 0,
      monthly: false,
      demo: 'reports',
    },
  ],

  // The three ready-made plans. Use service ids from the list above.
  starterPlans: [
    {
      title: "I'm opening a new shop",
      services: ['website', 'till', 'security'],
      background: '#fccf2b',
      textColour: '#1b1503',
    },
    {
      title: 'Nobody knows we exist',
      services: ['website', 'google', 'video'],
      background: '#fba6b7',
      textColour: '#33060f',
    },
    {
      title: 'I want to sell online',
      services: ['online', 'brand', 'care'],
      background: '#2c66da',
      textColour: '#fff',
    },
  ],

  // The one-minute check-up. "fix" is what gets suggested when someone answers No:
  // either a main service id, or the exact name of something in the full list below.
  checkup: [
    { question: 'Do your Google hours match your real hours?', fix: { fullList: 'Google Business Profile' } },
    { question: 'Does your website work well on a phone?', fix: { service: 'website' } },
    { question: 'Can customers order or book online?', fix: { fullList: 'Booking and order forms' } },
    { question: 'Has your till printed every receipt this week?', fix: { service: 'till' } },
    { question: 'Does the Wi-Fi reach every corner?', fix: { fullList: 'Wi-Fi and networks' } },
    {
      question: 'Do your main accounts ask for a code when you sign in?',
      fix: { fullList: 'Two-step sign-in' },
    },
    {
      question: 'Could you get your files back if the computer died today?',
      fix: { fullList: 'Backup and data recovery' },
    },
    { question: 'Do you know your best-selling day?', fix: { service: 'reports' } },
  ],

  // The buttons above the full list. "search" is the word that gets searched.
  problems: [
    { label: 'Nobody finds me online', search: 'nobody' },
    { label: 'My Wi-Fi keeps dropping', search: 'wifi' },
    { label: 'I think I got hacked', search: 'hacked' },
    { label: 'Too much paperwork', search: 'paperwork' },
    { label: 'My computer is slow', search: 'slow' },
  ],

  // The full list. "searchWords" are extra words that help people find it.
  fullList: [
    {
      group: 'Websites and apps',
      services: [
        { name: 'Business website', searchWords: 'online page site' },
        { name: 'Online store', searchWords: 'shop sell orders' },
        { name: 'Booking and order forms', searchWords: 'appointments calendar' },
        { name: 'Custom web app', searchWords: 'software system' },
        { name: 'WordPress fixes', searchWords: 'site broken slow update' },
        { name: 'Domain, hosting and email', searchWords: 'address business mail' },
      ],
    },
    {
      group: 'Marketing and design',
      services: [
        { name: 'Google Business Profile', searchWords: 'found customers maps hours nobody' },
        { name: 'SEO', searchWords: 'found customers search nobody' },
        { name: 'Google, Facebook and Instagram ads', searchWords: 'customers meta nobody' },
        { name: 'Logo and branding', searchWords: 'design look' },
        { name: 'Flyers and brochures', searchWords: 'design print' },
        { name: 'Social media accounts and posts', searchWords: 'tiktok instagram facebook customers' },
      ],
    },
    {
      group: 'Selling online',
      services: [
        { name: 'Amazon seller account', searchWords: 'marketplace' },
        { name: 'eBay seller account', searchWords: 'marketplace' },
        { name: 'Product listings', searchWords: 'amazon ebay titles photos' },
        { name: 'Product graphics', searchWords: 'amazon ebay photos pictures' },
        { name: 'Shipping setup', searchWords: 'amazon ebay post parcels' },
        { name: 'Stock spreadsheet', searchWords: 'inventory excel count' },
      ],
    },
    {
      group: 'Shop technology',
      services: [
        { name: 'Till and POS setup', searchWords: 'payment cash register' },
        { name: 'Receipt printers and scanners', searchWords: 'printer barcode till' },
        { name: 'Wi-Fi and networks', searchWords: 'wifi internet slow drops' },
        { name: 'Computer setup and repair', searchWords: 'pc laptop slow broken windows mac' },
        { name: 'Internet phones (VoIP)', searchWords: 'phone calls' },
        { name: 'Staff laptops and accounts', searchWords: 'pc computer employees login' },
      ],
    },
    {
      group: 'Security and backup',
      services: [
        { name: 'Two-step sign-in', searchWords: 'password hacked login' },
        { name: 'Virus and scam check', searchWords: 'hacked malware antivirus slow' },
        { name: 'Backup and data recovery', searchWords: 'lost files deleted' },
        { name: 'VPN and remote access', searchWords: 'work from home' },
        { name: 'Who can see what', searchWords: 'staff access permission employees' },
        { name: 'Staff safety lesson', searchWords: 'training scam phishing hacked' },
      ],
    },
    {
      group: 'AI, video and reports',
      services: [
        { name: 'AI reply drafts', searchWords: 'chat customers messages' },
        { name: 'Automatic repeat jobs', searchWords: 'time busy paperwork' },
        { name: 'Scan paper into Excel', searchWords: 'ocr paperwork forms invoices' },
        { name: 'Sales reports and forecasts', searchWords: 'numbers money excel' },
        { name: 'Excel macros', searchWords: 'spreadsheet time numbers' },
        { name: 'Short videos with captions', searchWords: 'tiktok reels instagram customers' },
      ],
    },
    {
      group: 'Customers and bookings',
      services: [
        { name: 'Online booking page', searchWords: 'appointments calendar' },
        { name: 'QR code menu or price list', searchWords: 'restaurant food table' },
        { name: 'WhatsApp Business setup', searchWords: 'chat customers messages phone' },
        { name: 'Email newsletter', searchWords: 'customers mail offers nobody' },
        { name: 'Customer list, tidy and safe', searchWords: 'contacts excel database' },
        { name: 'Loyalty card setup', searchWords: 'customers repeat points' },
      ],
    },
    {
      group: 'Lessons and paperwork',
      services: [
        { name: 'One-to-one computer lessons', searchWords: 'training learn teach' },
        { name: 'Microsoft 365 or Google Workspace', searchWords: 'email office documents files' },
        { name: 'Invoice and quote templates', searchWords: 'paperwork bill excel' },
        { name: 'Moving to a new computer', searchWords: 'laptop pc files slow' },
        { name: 'Simple how-to guides for staff', searchWords: 'training learn employees' },
        { name: 'Signs, menus and price tags', searchWords: 'print design flyer' },
      ],
    },
  ],

  // What happens on each day of the monthly care calendar (day 1 to 28).
  careMonth: [
    { day: 2, title: 'Google check', text: 'I check your hours, photos and phone number on Google.' },
    { day: 3, title: 'Post 1', text: 'The first of four posts, approved by you before it goes out.' },
    { day: 5, title: 'Website', text: 'I update prices, photos or notices on your website.' },
    { day: 10, title: 'Post 2', text: 'The second post of the month.' },
    { day: 12, title: 'Backup', text: 'I make a backup and check that it opens.' },
    { day: 17, title: 'Post 3', text: 'The third post of the month.' },
    {
      day: 19,
      title: 'Remote help',
      text: 'Up to an hour of help by phone or screen share, on whatever is bothering you.',
    },
    { day: 24, title: 'Post 4', text: 'The last post of the month.' },
    {
      day: 26,
      title: 'Report',
      text: 'A one-page report: what I did, what changed, and what I suggest next.',
    },
  ],

  // The made-up example shops used in the demos.
  // Their colours are at the top of css/base.css.
  shops: {
    cafe: {
      label: 'Food',
      exampleName: 'Lucky Cup',
      picture: 'images/cafe.webp',
      items: [
        { name: 'Latte', price: 5.25 },
        { name: 'Milk tea', price: 4.75 },
        { name: 'Samosa', price: 3.5 },
        { name: 'Breakfast wrap', price: 8.95 },
      ],
      taxRate: 0.13,
      website: {
        menu: 'Menu',
        tagline: 'Fresh coffee, milk tea and a hot breakfast. Open from 7 every morning.',
        button: 'Order for pickup',
      },
      listing: {
        title: 'Ceramic cup and saucer, white, 250 ml',
        price: 24,
        points: ['Dishwasher and microwave safe', 'Packed to survive the trip'],
      },
      videoCaptions: ['Long morning?', 'Your latte is ready'],
      googleSearch: 'coffee near me',
    },
    salon: {
      label: 'Salon',
      exampleName: 'Rosewood',
      picture: 'images/salon.webp',
      items: [
        { name: 'Haircut', price: 35 },
        { name: 'Blow-dry', price: 30 },
        { name: 'Beard trim', price: 18 },
        { name: 'Hair mask', price: 12 },
      ],
      taxRate: 0.13,
      website: {
        menu: 'Prices',
        tagline: 'Cuts, colour and skin care, with a time that suits you.',
        button: 'Book a time',
      },
      listing: {
        title: 'Hand and body lotion with pump, 500 ml',
        price: 22,
        points: ['Light scent, not sticky', 'Pump locks for travel'],
      },
      videoCaptions: ['Dry winter skin?', 'One pump is enough'],
      googleSearch: 'haircut near me',
    },
    grocery: {
      label: 'Grocery',
      exampleName: 'Green Cart',
      picture: 'images/grocery.webp',
      items: [
        { name: 'Oranges, 1 kg', price: 4.49 },
        { name: 'Rice, 8 kg', price: 17.99 },
        { name: 'Lentils, 2 kg', price: 6.99 },
        { name: 'Milk, 4 L', price: 6.29 },
      ],
      taxRate: 0,
      website: {
        menu: 'This week',
        tagline: 'Fresh fruit, rice, lentils and everything else for dinner tonight.',
        button: "See this week's prices",
      },
      listing: {
        title: 'Fresh orange gift box, 4 kg',
        price: 32,
        points: ['Packed the day it ships', 'Ripe and ready to eat'],
      },
      videoCaptions: ['Just arrived', 'Sweet all the way through'],
      googleSearch: 'fresh fruit near me',
    },
    garage: {
      label: 'Garage',
      exampleName: 'Northside',
      picture: 'images/garage.webp',
      items: [
        { name: 'Oil change', price: 59 },
        { name: 'Tire swap', price: 80 },
        { name: 'Brake check', price: 40 },
        { name: 'Wiper blades', price: 24 },
      ],
      taxRate: 0.13,
      website: {
        menu: 'Services',
        tagline: 'Tires, brakes and oil changes, with the price agreed before we start.',
        button: 'Book your car in',
      },
      listing: {
        title: 'Alloy wheel with tire, 17 inch',
        price: 189,
        points: ['Balanced before shipping', 'Tell us your car and we check the fit'],
      },
      videoCaptions: ['Snow tires on yet?', 'Swapped in one visit'],
      googleSearch: 'tire change near me',
    },
  },
};
