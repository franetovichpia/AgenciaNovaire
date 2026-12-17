import type { Niche, Step } from "./niches";

export const stepsEn: Step[] = [
  {
    title: "We talk",
    text: "A free 30-minute meeting to get to know your business and what you need.",
  },
  {
    title: "We design",
    text: "We put together a visual proposal with your identity, before writing a single line of code.",
  },
  {
    title: "We build and launch",
    text: "We build the site, review it together and put it online, ready to receive inquiries.",
  },
];

export const nichesEn: Niche[] = [
  {
    slug: "arquitectos",
    label: "Architects",
    path: "/web-para-arquitectos",
    seoTitle: "Websites for Architects and Architecture Studios",
    seoDescription:
      "Websites for architects and architecture studios: project portfolio, project gallery, inquiry form and mobile-friendly design.",
    eyebrow: "Novaire Studio · Web design for architects",
    title: "Your architecture deserves a website",
    accent: "that lives up to it.",
    intro:
      "Websites for architects and architecture studios that want to present their projects, build trust and win new inquiries.",
    heroRatio: "4 / 5",
    heroImages: [
      {
        src: "/projects/bim-3d-5d/escritorio.jpg",
        alt: "Architect's portfolio with a 3D viewer on a laptop and monitor",
        caption: "Portfolio with 3D viewer",
      },
      {
        src: "/projects/landing-arquitecta/obra-ocampo.jpg",
        alt: "Architecture studio's projects website on a phone",
        caption: "Projects website",
      },
    ],
    includesTitle: "What your architecture website includes",
    includes: [
      {
        title: "Project portfolio",
        text: "Your projects presented with large photographs and simple navigation.",
      },
      {
        title: "Image and render gallery",
        text: "Images, renders and walkthroughs, even 3D viewers when the project calls for it.",
      },
      {
        title: "Studio presentation",
        text: "Who you are, how you work and what services you offer, with your own visual identity.",
      },
      {
        title: "Inquiries and WhatsApp",
        text: "Contact form and WhatsApp button so clients can reach you instantly.",
      },
      {
        title: "Mobile-friendly",
        text: "It looks and works great on any screen, because many inquiries come from phones.",
      },
      {
        title: "Dashboard to manage it",
        text: "Optionally, a dashboard so you can add and edit your projects without depending on anyone.",
      },
    ],
    exampleSlugs: [],
    showcases: [
      {
        eyebrow: "3D viewer",
        title: "Your projects, ready to explore on screen.",
        text: "For an architect, we built a portfolio with a 3D viewer and walkthrough of the model, filters by element and a dashboard to manage his projects. Clients explore the building from their computer or tablet.",
        layout: "duo",
        images: [
          {
            src: "/projects/bim-3d-5d/monitor.jpg",
            alt: "Architecture portfolio with a 3D viewer on a monitor and tablet",
          },
          {
            src: "/projects/bim-3d-5d/escritorio.jpg",
            alt: "Architect's website with a 3D viewer on a laptop and monitor",
          },
        ],
      },
      {
        eyebrow: "Projects website",
        title: "Every project, told with large photographs.",
        text: "For an architecture and landscape studio, we designed a site where each project has its own presentation, with full-screen images and a direct path to get in touch.",
        layout: "phones",
        images: [
          {
            src: "/projects/landing-arquitecta/inicio-taller.jpg",
            alt: "Homepage of an architecture studio's website",
            caption: "Homepage",
          },
          {
            src: "/projects/landing-arquitecta/obra-ocampo.jpg",
            alt: "Presentation of the Edificio Ocampo project",
            caption: "Built projects",
          },
          {
            src: "/projects/landing-arquitecta/obra-laguna.jpg",
            alt: "Presentation of the Casa Laguna project",
            caption: "Every project, a story",
          },
          {
            src: "/projects/landing-arquitecta/imaginando.jpg",
            alt: "Section to start an inquiry: own home or investment project",
            caption: "A first step to get in touch",
          },
        ],
      },
    ],
    steps: stepsEn,
    faq: [
      {
        question: "Can I show my projects in 3D?",
        answer:
          "Yes. We've built 3D viewers and walkthroughs for an architect's portfolio, as well as image and render galleries.",
      },
      {
        question: "Will I be able to add my own projects?",
        answer:
          "If you need it, we include an admin dashboard so you can add and edit projects on your own.",
      },
      {
        question: "How long does a website for an architecture studio take?",
        answer:
          "A presentation website can be ready in a few weeks. If it includes a dashboard or a 3D viewer, the timeline is set in the proposal.",
      },
    ],
    whatsappText: "Hi! I'd like a website for my architecture studio.",
  },
  {
    slug: "inmobiliarias",
    label: "Real estate",
    path: "/web-para-inmobiliarias",
    seoTitle: "Websites for Real Estate Agencies",
    seoDescription:
      "Websites for real estate agencies and developments: property listings, listing pages with photos, inquiry form and direct WhatsApp contact.",
    eyebrow: "Novaire Studio · Web design for real estate",
    title: "Your properties deserve to be shown",
    accent: "for what they are.",
    intro:
      "Websites for real estate agencies and developments that present every property clearly, build trust and turn visits into inquiries.",
    heroRatio: "4 / 5",
    heroImages: [
      {
        src: "/projects/inmobiliaria-demo/laptop-tablet.jpg",
        alt: "Real estate website demo with search and property page",
        caption: "Demo · Search and listings",
      },
    ],
    includesTitle: "What your real estate website includes",
    includes: [
      {
        title: "Property listings",
        text: "An organized list with simple filters by type, area and operation.",
      },
      {
        title: "Listing pages with photos",
        text: "Each property with its gallery, description, location and key details.",
      },
      {
        title: "Inquiries per property",
        text: "Form and WhatsApp with the listing already filled in, so no inquiry gets lost.",
      },
      {
        title: "Dashboard to manage it",
        text: "Add, edit and pause properties yourself, without asking a developer for changes.",
      },
      {
        title: "Agency presentation",
        text: "Your team, your track record and your services, with a professional image.",
      },
      {
        title: "Mobile-friendly",
        text: "Most people search for properties on their phones: the site is designed for that screen first.",
      },
    ],
    exampleSlugs: [],
    showcases: [
      {
        eyebrow: "Real estate demo",
        title: "Clear search, listings with photos and a management dashboard.",
        text: "This is how your agency could look: search by operation, type and city, featured properties with their photos and an inquiry form on every listing, with a dashboard to manage it all.",
        layout: "single",
        images: [
          {
            src: "/projects/inmobiliaria-demo/laptop-tablet.jpg",
            alt: "Real estate website demo with search and featured properties on a laptop and a property page on a tablet",
          },
        ],
      },
    ],
    steps: stepsEn,
    faq: [
      {
        question: "Can I add and remove properties myself?",
        answer:
          "Yes. We include a simple dashboard to publish, edit and pause properties without technical knowledge.",
      },
      {
        question: "Does it also work for developments?",
        answer:
          "Yes. We can build a website for a specific development, with its units, floor plans and contact form.",
      },
      {
        question: "Can it connect to WhatsApp?",
        answer:
          "Yes. Each property can have a button that opens WhatsApp with the property already mentioned.",
      },
    ],
    whatsappText: "Hi! I'd like a website for my real estate agency.",
  },
  {
    slug: "turismo",
    label: "Tourism",
    path: "/web-para-turismo",
    seoTitle: "Websites for Travel Agencies and Tourism",
    seoDescription:
      "Websites for travel agencies, accommodations and tourism businesses: packages, galleries, bookings and WhatsApp inquiries.",
    eyebrow: "Novaire Studio · Web design for tourism",
    title: "Make your destination look as good",
    accent: "as it feels.",
    intro:
      "Websites for travel agencies, accommodations and tourism businesses that inspire visitors and turn them into bookings.",
    heroRatio: "5 / 4",
    heroImages: [
      {
        src: "/projects/turismo-demo/inicio.jpg",
        alt: "Homepage of a travel agency website",
        caption: "Demo · Travel agency",
      },
      {
        src: "/projects/surf-trips/inicio.jpg",
        alt: "Homepage of the Surf Trips website",
        caption: "Surf Trips",
      },
    ],
    includesTitle: "What your tourism website includes",
    includes: [
      {
        title: "Packages and experiences",
        text: "Each destination or service presented with photos, details and clear prices.",
      },
      {
        title: "Visual gallery",
        text: "Large images that convey the experience, which is what sells most in tourism.",
      },
      {
        title: "Online bookings",
        text: "Booking system with calendar and availability, to avoid back-and-forth messages.",
      },
      {
        title: "WhatsApp inquiries",
        text: "Direct contact to answer questions and close the booking on the spot.",
      },
      {
        title: "Admin dashboard",
        text: "Edit packages, dates and prices on your own, whenever you need.",
      },
      {
        title: "Mobile-friendly",
        text: "Designed for people planning a trip from their phone, at any time of day.",
      },
    ],
    exampleSlugs: [],
    showcases: [
      {
        eyebrow: "Demo · Travel agency",
        title: "Inspiring destinations and a direct path to get in touch.",
        text: "This is how your agency could look: a homepage with images that make people want to travel, destinations and offers in detail, and the WhatsApp conversation always at hand.",
        layout: "gallery",
        images: [
          {
            src: "/projects/turismo-demo/inicio.jpg",
            alt: "Homepage of a travel agency website with a Caribbean beach and a plane",
            caption: "A homepage that invites you to travel",
          },
          {
            src: "/projects/turismo-demo/destinos.jpg",
            alt: "Destination search and cards for the Caribbean, Brazil and Europe",
            caption: "Search and destinations",
          },
          {
            src: "/projects/turismo-demo/propuesta.jpg",
            alt: "Detail of a Caribbean trip offer with an inquiry button",
            caption: "Every offer, in detail",
          },
          {
            src: "/projects/turismo-demo/contacto.jpg",
            alt: "WhatsApp contact section of a travel agency",
            caption: "WhatsApp contact",
          },
        ],
      },
      {
        eyebrow: "Demo · Surf trips",
        title: "A brand with its own identity, from the first scroll.",
        text: "For a surf trip business: a homepage with full-screen images, destinations in motion and a form that builds the inquiry and sends it via WhatsApp.",
        ratio: "1100 / 865",
        layout: "steps",
        images: [
          {
            src: "/projects/surf-trips/inicio.jpg",
            alt: "Surf Trips homepage with surfers by the sea",
            caption: "Full-screen homepage",
          },
          {
            src: "/projects/surf-trips/destinos.jpg",
            alt: "Animated strip of destinations such as Sri Lanka, Europe and Costa Rica",
            caption: "Destinations in motion",
          },
          {
            src: "/projects/surf-trips/formulario.jpg",
            alt: "Inquiry form with destination, level and number of people",
            caption: "A form that arrives on WhatsApp",
          },
        ],
      },
    ],
    steps: stepsEn,
    faq: [
      {
        question: "Can people book from the website?",
        answer:
          "Yes. We can add a booking system with calendar and availability, like the one we use for our own online calendar.",
      },
      {
        question: "Does it work for accommodations and not just agencies?",
        answer:
          "Yes. We build websites for agencies, accommodations, excursions and other tourism businesses.",
      },
      {
        question: "Can I update prices and packages myself?",
        answer:
          "Yes, with a simple admin dashboard, without depending on a developer.",
      },
    ],
    whatsappText: "Hi! I'd like a website for my tourism business.",
  },
  {
    slug: "esteticas",
    label: "Beauty clinics",
    path: "/web-para-esteticas",
    seoTitle: "Websites for Beauty and Aesthetic Clinics",
    seoDescription:
      "Websites for beauty clinics and spas with a treatment catalog, online booking with calendar and an appointment management dashboard.",
    eyebrow: "Novaire Studio · Web design for beauty clinics",
    title: "Let your clients book their appointment",
    accent: "without messaging you.",
    intro:
      "Websites for beauty clinics, spas and salons, with a treatment catalog, online booking and calendar management in one place.",
    heroRatio: "16 / 10",
    heroImages: [
      {
        src: "/projects/esteticas/sitio-inicio.jpg",
        alt: "Homepage of a beauty clinic website",
        caption: "Demo · Beauty clinic",
      },
      {
        src: "/projects/esteticas/turnos-calendario.jpg",
        alt: "Appointment booking calendar",
        caption: "Online booking",
      },
    ],
    includesTitle: "What your beauty clinic website and booking system include",
    includes: [
      {
        title: "Treatment catalog",
        text: "Each service with its description, length and reference price, sorted by category and with search.",
      },
      {
        title: "Online booking",
        text: "Your clients choose the service, professional, day and time in a few steps, from their phone.",
      },
      {
        title: "Calendar and availability",
        text: "Booked times stop being offered automatically: no overlaps and no back-and-forth messages.",
      },
      {
        title: "Confirmation and reminders",
        text: "Clients receive their booking confirmation and a reminder before the appointment.",
      },
      {
        title: "Calendar management dashboard",
        text: "You see and manage appointments, services, prices and professionals in a simple dashboard.",
      },
      {
        title: "Tailored design",
        text: "A website with your clinic's identity: photos, colors and typography that convey calm and trust.",
      },
    ],
    exampleSlugs: [],
    showcases: [
      {
        eyebrow: "Demo · Beauty clinic",
        title: "A website that feels calm and sells your treatments.",
        text: "This is how your clinic could look: carefully chosen photographs, your most popular treatments in view and a booking button always present.",
        layout: "wide",
        images: [
          {
            src: "/projects/esteticas/sitio-inicio.jpg",
            alt: "Homepage of a beauty clinic website with treatments and a booking button",
          },
          {
            src: "/projects/esteticas/sitio-reservar.jpg",
            alt: "Final section of a beauty clinic website with services, hours and contact",
          },
        ],
      },
      {
        eyebrow: "Appointment management",
        title: "From choosing the service to a confirmed booking, in three steps.",
        text: "The booking system guides your clients: they pick the treatment, see only the free days and times and get the confirmation instantly.",
        layout: "steps",
        images: [
          {
            src: "/projects/esteticas/turnos-servicios.jpg",
            alt: "Booking step 1: list of services with prices and search",
            caption: "Choose the service",
          },
          {
            src: "/projects/esteticas/turnos-calendario.jpg",
            alt: "Booking step 3: calendar with available days and times",
            caption: "Available day and time",
          },
          {
            src: "/projects/esteticas/turnos-confirmacion.jpg",
            alt: "Booking confirmed screen",
            caption: "Booking confirmed",
          },
        ],
      },
    ],
    steps: stepsEn,
    faq: [
      {
        question: "Can my clients book from their phone?",
        answer:
          "Yes. The booking system is designed mobile-first: they pick the service, day and time in a few steps.",
      },
      {
        question: "Can I manage several professionals and services?",
        answer:
          "Yes. Each service has its own length and price, and appointments can be assigned to different professionals.",
      },
      {
        question: "Will I be able to change prices and hours myself?",
        answer:
          "Yes. We include a management dashboard to edit services, prices and hours and see the calendar without depending on a developer.",
      },
    ],
    whatsappText: "Hi! I'd like a website with online booking for my beauty clinic.",
  },
  {
    slug: "academias",
    label: "Schools and courses",
    path: "/web-para-academias",
    seoTitle: "Websites for Schools and Courses",
    seoDescription:
      "Websites for schools, institutes and trade courses: course catalog, upcoming dates with available spots, teaching method and inquiries or sign-up via WhatsApp.",
    eyebrow: "Novaire Studio · Web design for schools and courses",
    title: "Fill your courses with",
    accent: "a website that helps people choose.",
    intro:
      "Websites for schools, institutes and trade courses that present their offer clearly, publish upcoming dates and turn visits into sign-ups.",
    heroRatio: "5 / 4",
    heroImages: [
      {
        src: "/projects/academia-demo/inicio.jpg",
        alt: "Homepage of a mechanics school website",
        caption: "Demo · Course school",
      },
    ],
    includesTitle: "What your courses and training website includes",
    includes: [
      {
        title: "Course catalog",
        text: "Each course with its content, length, format and who it's for.",
      },
      {
        title: "Upcoming dates and spots",
        text: "A calendar of start dates with times and available spots, always in view.",
      },
      {
        title: "Sign-up and inquiries",
        text: "A WhatsApp inquiry button on every course and a form to save a spot.",
      },
      {
        title: "Your teaching method, well told",
        text: "How people learn, who teaches and what results to expect, to build trust.",
      },
      {
        title: "Dashboard to update dates",
        text: "Edit courses, spots and dates on your own, without depending on a developer.",
      },
      {
        title: "Mobile-friendly",
        text: "Future students compare options on their phones: the website is designed for that screen.",
      },
    ],
    exampleSlugs: [],
    showcases: [
      {
        eyebrow: "Demo · Mechanics course school",
        title: "A clear offer, with courses and dates in view.",
        text: "This is how your school could look: a homepage that says what you'll learn, a list of upcoming dates with available spots and an inquiry button on each one.",
        layout: "gallery",
        images: [
          {
            src: "/projects/academia-demo/inicio.jpg",
            alt: "Homepage of an auto mechanics school website with buttons for courses and dates",
            caption: "Homepage and offer",
          },
          {
            src: "/projects/academia-demo/fechas.jpg",
            alt: "List of upcoming course dates with free spots and an inquiry button",
            caption: "Upcoming dates and spots",
          },
        ],
      },
      {
        eyebrow: "Teaching method",
        title: "Show how people learn, not just what you teach.",
        text: "A teaching method section with numbered steps and an image of the trade helps students understand how you teach before they write to you.",
        layout: "wide",
        images: [
          {
            src: "/projects/academia-demo/metodologia.jpg",
            alt: "Teaching method section of a school with three steps and a photo of a car dashboard",
          },
        ],
      },
    ],
    steps: stepsEn,
    faq: [
      {
        question: "Can I publish the dates and spots for each course?",
        answer:
          "Yes. We build a list of upcoming dates with times and spots, and a dashboard so you can keep it updated.",
      },
      {
        question: "Can students sign up from the website?",
        answer:
          "They can ask questions or save their spot with a form or via WhatsApp. If you need online sign-up and payments, we can look into that too.",
      },
      {
        question: "Does it work for any kind of course?",
        answer:
          "Yes: trades, languages, professional training, workshops and online or in-person courses.",
      },
    ],
    whatsappText: "Hi! I'd like a website for my school.",
  },
  {
    slug: "concesionarias",
    label: "Car dealerships",
    path: "/web-para-concesionarias",
    seoTitle: "Websites for Car Dealerships",
    seoDescription:
      "Websites for car dealerships: vehicle inventory with search, trade-in quotes, financing and direct WhatsApp contact.",
    eyebrow: "Novaire Studio · Web design for car dealerships",
    title: "Show your inventory for what it is:",
    accent: "an opportunity.",
    intro:
      "Websites for car dealerships with up-to-date inventory, vehicle search, trade-in quotes and direct contact with your sales team.",
    heroRatio: "16 / 10",
    heroImages: [
      {
        src: "/projects/concesionaria-demo/inicio.jpg",
        alt: "Homepage of a car dealership website with vehicle search",
        caption: "Demo · Car dealership",
      },
    ],
    includesTitle: "What your car dealership website includes",
    includes: [
      {
        title: "Inventory with search",
        text: "Available vehicles, with filters by type, brand and arrival date.",
      },
      {
        title: "Vehicle pages with photos and details",
        text: "Each vehicle with its gallery, year, mileage, price and an inquiry button.",
      },
      {
        title: "Trade-in quotes",
        text: "A form where clients upload photos, mileage and a description of their used car.",
      },
      {
        title: "WhatsApp inquiries",
        text: "Floating button and direct contact with the salesperson from every unit.",
      },
      {
        title: "Dashboard to add vehicles",
        text: "Publish, edit and mark your units as sold without asking anyone for changes.",
      },
      {
        title: "Comparison and paperwork",
        text: "Sections to compare units and ask about registration paperwork and financing.",
      },
    ],
    exampleSlugs: [],
    showcases: [
      {
        eyebrow: "Demo · Car dealership",
        title: "Vehicle search, right at first glance.",
        text: "This is how your dealership could look: a bold homepage with inventory search, quick access to a trade-in quote and direct contact via WhatsApp and Instagram.",
        layout: "wide",
        images: [
          {
            src: "/projects/concesionaria-demo/inicio.jpg",
            alt: "Homepage of a car dealership website with vehicle search by type and brand",
          },
        ],
      },
      {
        eyebrow: "Trade-in",
        title: "Turn people who want to trade in their car into inquiries.",
        text: "A featured block invites visitors to get a quote for their used car, with photos and mileage, to take it as part of the payment or as a trade-in.",
        layout: "single",
        ratio: "922 / 857",
        images: [
          {
            src: "/projects/concesionaria-demo/permuta.jpg",
            alt: "Block to get a trade-in quote for a used car, with years in business",
          },
        ],
      },
    ],
    steps: stepsEn,
    faq: [
      {
        question: "Can I add and update the inventory myself?",
        answer:
          "Yes. We include a dashboard to publish, edit and mark your vehicles as sold.",
      },
      {
        question: "Can it connect to WhatsApp and social media?",
        answer:
          "Yes. Each unit can have a WhatsApp inquiry button, and the website links to your Instagram and other channels.",
      },
      {
        question: "Can we offer financing and trade-in quotes?",
        answer:
          "Yes. We build forms to quote used cars and ask about financing, which go straight to your sales team.",
      },
    ],
    whatsappText: "Hi! I'd like a website for my car dealership.",
  },
];
