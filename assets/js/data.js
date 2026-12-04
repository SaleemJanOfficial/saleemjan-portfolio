/*
  Portfolio content. Edit this file to update the website:
  what I do (pillars, specialties), the platform map, projects, skills,
  experience, education, principles and contact details.
  The page reads everything from window.PORTFOLIO (see assets/js/main.js).
*/
window.PORTFOLIO = {
  name: "Saleem Jan",
  role: ".NET Developer",
  yearsExperience: "3+",
  location: "Swabi / Islamabad, Pakistan",
  email: "Saleemjan3344@gmail.com",
  phoneDisplay: "+92 310 8291930",
  whatsappNumber: "923108291930",
  whatsappHello: "Hi Saleem, I found your portfolio and would like to talk about a project.",

  links: {
    linkedin: "https://www.linkedin.com/in/saleemjanofficial/",
    github: "https://github.com/SaleemJanOfficial",
    cvPdf: "assets/Saleem-Jan-CV.pdf"
  },

  stats: [
    { value: "3+", label: "Years building production .NET software" },
    { value: "8+", label: "Apps and modules shipped in one product suite" },
    { value: "3", label: "Platforms: desktop, web and mobile" }
  ],

  /* "What I do": three platforms, then the things I am strongest at */
  pillars: [
    {
      icon: "desktop",
      title: "Desktop",
      text: "Windows apps for the counter and the back room: quick to use, and still working when the internet is not.",
      tech: ["WPF", "WinForms", "SQLite", "EF6"]
    },
    {
      icon: "layers",
      title: "Web & APIs",
      text: "Back offices, dashboards and the APIs that tie every screen and device to one database.",
      tech: ["ASP.NET Core", "ASP.NET MVC", "Blazor", "React", "SignalR"]
    },
    {
      icon: "mobile",
      title: "Mobile",
      text: "Android apps for staff on the move, such as delivery riders, on the same backend as the POS.",
      tech: ["Flutter", "Firebase push", "REST APIs"]
    }
  ],

  specialties: [
    "Point of sale & stock",
    "FBR, PRA & BRA tax invoicing",
    "Live updates with SignalR",
    "Offline-first sync",
    "Tracing hard bugs to the root",
    "Moving apps to newer .NET"
  ],

  /*
    The restaurant system diagram. Each node opens the project with the same title.
    left = apps that send orders in, right = screens that receive and act on them.
  */
  platform: {
    hub: { title: "Cloud API", tech: "ASP.NET Core · SignalR · SQL Server", text: "Sends each order to the right screen as it happens, and keeps offline tills in sync." },
    left: [
      { icon: "tablet", title: "Waiter app", tech: "Table orders", project: "Waiter App & Tab Ordering" },
      { icon: "globe", title: "Online ordering", tech: "React", project: "Online Ordering (React)" },
      { icon: "mobile", title: "Rider app", tech: "Flutter · Firebase", project: "Delivery Rider App & API" }
    ],
    right: [
      { icon: "restaurant", title: "Restaurant POS", tech: "WPF · works offline · FBR/PRA/BRA", project: "Offline-first Restaurant POS" },
      { icon: "chef", title: "Kitchen screen", tech: "Blazor", project: "Kitchen Display System (KDS)" },
      { icon: "chat", title: "Support chat", tech: "SignalR · web dashboard", project: "Hybrid Support Chat & Remote Help" }
    ]
  },

  projectCategories: {
    all: "All",
    restaurant: "Restaurant",
    retail: "Retail & ERP",
    desktop: "Desktop",
    web: "Web",
    mobile: "Mobile",
    academic: "Academic"
  },

  /*
    image: optional path to a screenshot, e.g. "assets/img/projects/pos.png".
    Without an image the card shows a drawn cover with the project icon.
  */
  projects: [
    {
      title: "Offline-first Restaurant POS",
      icon: "restaurant",
      categories: ["restaurant", "desktop"],
      context: "Moneypex suite, ARK IT Services",
      summary: "Desktop POS for restaurants that keeps selling without internet and syncs with the cloud.",
      problem: "Restaurants cannot stop selling when the internet drops, and orders arrive from many places at once: the counter, waiters, online ordering and delivery.",
      solution: "A WPF POS with a local SQLite database that works fully offline and syncs with the cloud. Orders from every channel reach the right terminal in real time over SignalR.",
      features: [
        "Dine-in, takeaway, delivery and FoodPanda order types",
        "Offline mode with automatic cloud sync",
        "Live orders from the waiter app and online ordering",
        "FBR / PRA / BRA tax invoices and custom receipt templates",
        "English and Urdu interface"
      ],
      tech: ["C#", "WPF", "Entity Framework 6", "SQLite", "SignalR", "SQL Server"],
      image: null
    },
    {
      title: "Delivery Rider App & API",
      icon: "mobile",
      categories: ["mobile", "restaurant"],
      context: "Moneypex suite, ARK IT Services",
      summary: "Android app for delivery riders, with push notifications and its own API.",
      problem: "Restaurants need to hand delivery orders to riders, follow each delivery and reconcile the cash every rider collects.",
      solution: "An ASP.NET Core API and a Flutter Android app. Riders log in, see their pending orders, mark them delivered and track cash and payments. New orders arrive as Firebase push notifications.",
      features: [
        "Rider login and order list (pending and completed)",
        "Mark orders delivered from the phone",
        "Cash balance, payments and history",
        "Push notifications with Firebase Cloud Messaging",
        "POS updates in real time when a rider completes an order"
      ],
      tech: ["Flutter", "Dart", "Firebase (FCM)", "ASP.NET Core Web API", "SignalR", "SQL Server"],
      image: null
    },
    {
      title: "Waiter App & Tab Ordering",
      icon: "tablet",
      categories: ["restaurant", "mobile"],
      context: "Moneypex suite, ARK IT Services",
      summary: "Waiters take table orders on a handheld device and send them straight to the POS.",
      problem: "Walking every order to the counter is slow and mistakes happen when tickets are re-typed.",
      solution: "The waiter app sends tab orders to the API, which pushes them to the right POS terminal over SignalR. Once payment is taken, the order is locked against further changes.",
      features: [
        "Table (tab) orders from a handheld device",
        "Orders pushed to the correct POS terminal",
        "Order locked after payment"
      ],
      tech: ["C#", "ASP.NET Core Web API", "SignalR", "SQL Server"],
      image: null
    },
    {
      title: "Kitchen Display System (KDS)",
      icon: "chef",
      categories: ["restaurant", "web"],
      context: "Moneypex suite, ARK IT Services",
      summary: "A screen in the kitchen that shows live orders, so cooks always know what to prepare next.",
      problem: "Paper tickets get lost, and the kitchen often hears about order changes too late.",
      solution: "A Blazor app that shows incoming orders live and highlights items that were changed after the order was sent.",
      features: [
        "Live order queue for the kitchen",
        "Changed items highlighted",
        "Runs in the browser on any kitchen screen"
      ],
      tech: ["Blazor", "ASP.NET Core", "SignalR", "SQL Server"],
      image: null
    },
    {
      title: "Online Ordering (React)",
      icon: "globe",
      categories: ["restaurant", "web"],
      context: "Moneypex suite, ARK IT Services",
      summary: "Web ordering for restaurant customers, connected to the POS through a public API.",
      problem: "Restaurants want customers to order online without someone typing those orders into the POS again.",
      solution: "A React ordering app on top of a public ASP.NET Core API. Orders go straight to the restaurant's POS in real time.",
      features: [
        "Menu, cart and checkout for customers",
        "Delivery and collection orders",
        "Orders delivered to the POS over SignalR",
        "Public API reviewed and audited for performance"
      ],
      tech: ["React", "ASP.NET Core Web API", "SignalR", "SQL Server"],
      image: null
    },
    {
      title: "Hybrid Support Chat & Remote Help",
      icon: "chat",
      categories: ["desktop", "web"],
      context: "Moneypex suite, ARK IT Services",
      summary: "Chat between shop staff and the support team, built into the POS, with one-click remote support.",
      problem: "POS users need quick help without leaving the app, and the support team needs one place to answer every client.",
      solution: "A Support API with SignalR, a chat panel inside the WPF POS apps and a web dashboard for the support team. Staff can start a RustDesk remote session in one click.",
      features: [
        "Real-time messages over SignalR",
        "Chat inside the retail and restaurant POS",
        "Web dashboard for support agents",
        "Unread message badges",
        "One-click remote support with RustDesk"
      ],
      tech: ["SignalR", "ASP.NET Core", "WPF", "C#", "SQL Server", "RustDesk"],
      image: null
    },
    {
      title: "Retail POS & Back Office",
      icon: "pos",
      categories: ["retail", "desktop", "web"],
      context: "Moneypex suite, ARK IT Services",
      summary: "POS and back-office web app for retail and shoe stores: purchasing, stock and reports.",
      problem: "Multi-shop retailers need purchasing, stock and supplier accounts in one place, with reports they can trust.",
      solution: "A WPF POS for the shops and an ASP.NET MVC back office on .NET 8 and EF Core, with data synced between shops and the cloud.",
      features: [
        "Purchase invoices with discount and tax",
        "Quotations and product bundles",
        "Supplier import from Excel",
        "Stock transfer and supplier payment reports",
        "Multi-shop setup"
      ],
      tech: [".NET 8", "EF Core", "ASP.NET MVC", "WPF", "SQL Server", "MongoDB"],
      image: null
    },
    {
      title: "FBR / PRA / BRA Tax Invoicing",
      icon: "tax",
      categories: ["retail", "restaurant"],
      context: "Moneypex suite, ARK IT Services",
      summary: "Sales-tax reporting built into the POS: FBR (federal), PRA (Punjab) and BRA (Balochistan).",
      problem: "Businesses in Pakistan must report sales invoices to the federal or provincial tax authority.",
      solution: "The POS reports each invoice to FBR, PRA or BRA, prints the tax details on the receipt and includes them in tax reports.",
      features: [
        "Invoice reporting from the POS",
        "FBR POS ID and NTN on receipts",
        "FBR tax report in the back office"
      ],
      tech: ["C#", "REST APIs", "ASP.NET", "SQL Server"],
      image: null
    },
    {
      title: "Library Management System",
      icon: "book",
      categories: ["academic", "desktop"],
      context: "Final Year Project, University of Swabi, 2023",
      summary: "Desktop app to manage books, students and issue/return records.",
      problem: "The library tracked books, members and fines by hand.",
      solution: "A WinForms app on SQL Server with role-based login for admins and librarians.",
      features: [
        "Book search and inventory",
        "Issue and return records",
        "Late fee calculation",
        "Reports",
        "Role-based login (admin, librarian)"
      ],
      tech: ["C#", "WinForms", "SQL Server"],
      image: null
    }
  ],

  skills: [
    { group: "Languages", items: ["C#", "SQL (T-SQL)", "JavaScript", "Dart", "HTML", "CSS"] },
    { group: ".NET", items: [".NET Framework 4.8", ".NET 6", ".NET 8", ".NET 10"] },
    { group: "Backend", items: ["ASP.NET Core Web API", "ASP.NET MVC 5", "REST APIs", "SignalR", "EF Core / EF6", "LINQ"] },
    { group: "Desktop", items: ["WPF (XAML)", "WinForms"] },
    { group: "Web & Mobile", items: ["React", "Blazor", "jQuery", "Bootstrap", "Flutter", "Firebase FCM"] },
    { group: "Databases", items: ["SQL Server", "SQLite", "MongoDB"] },
    { group: "Tools", items: ["Visual Studio", "Git", "Azure DevOps", "IIS", "Postman"] }
  ],

  experience: [
    {
      role: ".NET Developer",
      company: "ARK IT Services",
      period: "Jan 2024 – Present",
      location: "Swabi / Islamabad",
      bullets: [
        "Develop and maintain Moneypex, a POS and ERP suite for restaurants, retail and shoe stores.",
        "Built the offline-first restaurant POS, real-time order flow with SignalR, the rider app (Flutter) and the Blazor KDS.",
        "Built a hybrid support chat (WPF + web dashboard + API) with one-click remote support.",
        "Integrated FBR, PRA and BRA tax invoicing and built back-office reports.",
        "Traced and fixed critical production bugs; worked across .NET Framework 4.8, .NET 6, 8 and 10; deployed to IIS."
      ]
    }
  ],

  education: [
    { title: "BS Computer Science", place: "University of Swabi (Govt. Post Graduate College Swabi)", period: "2019 – 2025", detail: "CGPA 3.12 / 4.00" },
    { title: "DAE (Electrical) and DIT", place: "KPBTE Peshawar", period: "2019", detail: "" }
  ],

  /* Shown in the About section */
  principles: [
    { title: "Learn the business first", text: "Software for a counter, a kitchen or a rider has to fit how those people really work." },
    { title: "Fix the cause, not the symptom", text: "I trace a bug to where it starts before I change any code." },
    { title: "Keep people in the loop", text: "Short, regular updates in English, Urdu or Pashto." }
  ]
};
