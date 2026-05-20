const STORAGE_KEY = "autoStartLanguage";

// Update user-facing business data, prices, links and SEO copy here when the offer changes.
const translations = {
  pl: {
    metaTitle: "AUTO-START Szczecin — prawo jazdy kat. B",
    metaDescription:
      "Kameralna szkoła jazdy AUTO-START w Szczecinie. Kursy prawa jazdy kat. B, jazdy na Toyota Yaris, indywidualne podejście i spokojne przygotowanie do egzaminu.",
    ogTitle: "AUTO-START Szczecin — prawo jazdy kat. B",
    ogDescription:
      "Kameralny ośrodek szkolenia kierowców w Szczecinie. Kursy kat. B, Toyota Yaris, małe grupy i indywidualne podejście.",
    skipLink: "Przejdź do treści",
    navAria: "Główna nawigacja",
    footerNavAria: "Nawigacja w stopce",
    langAria: "Wybór języka",
    menuToggle: "Otwórz menu",
    menuClose: "Zamknij menu",
    brandAlt: "AUTO-START Ośrodek Szkolenia Kierowców",
    brandSub: "Ośrodek Szkolenia Kierowców",
    navOffer: "Kursy i ceny",
    navPricing: "Dlaczego my",
    navReviews: "Opinie",
    navToyota: "Samochody",
    navProcess: "Przebieg kursu",
    navContact: "Kontakt",
    headerCall: "Zadzwoń: 662 321 321",
    heroEyebrow: "AUTO-START · Szczecin · kat. B",
    heroTitle: "Prawo jazdy kat. B w\u00a0Szczecinie",
    heroLead:
      "Kameralna szkoła jazdy, spokojny rytm nauki i konkretne przygotowanie do samodzielnej jazdy.",
    heroSupport:
      "Jazdy dopasowujemy do tygodnia, a trudniejsze elementy ćwiczymy bez pośpiechu.",
    heroPrimary: "Zadzwoń teraz",
    heroSecondary: "Kursy i ceny",
    heroImageAlt: "Samochód szkoleniowy AUTO-START z kursantką, instruktorem i tablicą L na dachu.",
    heroImageCaption:
      "Jazdy odbywają się na Toyota Yaris. Znajome auto może pomóc podejść do egzaminu spokojniej.",
    offerEyebrow: "Kursy i ceny",
    offerTitle: "Wybierz tempo nauki",
    offerIntro:
      "Najważniejsze informacje są w jednym miejscu: zakres kursu, rytm zajęć i aktualna cena.",
    offerCard1Title: "Kurs podstawowy kat. B",
    offerCard1Text:
      "30 godzin teorii i 30 godzin praktyki. W cenie kursu są materiały dydaktyczne oraz egzamin wewnętrzny.",
    offerCard2Title: "Kurs rozszerzony",
    offerCard2Text:
      "Kurs podstawowy powiększony o pakiet 10 dodatkowych godzin praktyki. Dobry wybór, jeśli chcesz więcej czasu za kierownicą.",
    offerCard3Title: "Kurs indywidualny",
    offerCard3Text:
      "Dla osób, które potrzebują spokojniejszego tempa, większej elastyczności lub bardziej osobistego podejścia.",
    offerCard4Title: "Kurs ekspresowy",
    offerCard4Text: "Intensywna forma nauki dla osób, którym zależy na szybszej realizacji kursu.",
    offerCard5Title: "Kurs weekendowy",
    offerCard5Text:
      "Teoria realizowana w piątek, sobotę i niedzielę — wygodnie dla osób pracujących lub uczących się.",
    offerCard6Title: "Jazdy doszkalające",
    offerCard6Text:
      "Dodatkowe lub sprawdzające jazdy przed egzaminem. Możliwe również jazdy samochodem klienta.",
    offerNote:
      "W ramach nauki dostępne są pomoce dydaktyczne, podręczniki, kod dostępu do testów online oraz programy do ćwiczeń egzaminacyjnych.",
    extraPricesAria: "Pozostałe ceny",
    pricingCta: "Zapytaj o najbliższy kurs",
    price1Value: "4600 zł",
    price2Value: "6000 zł",
    price3Value: "5000 zł",
    price4Value: "5000 zł",
    price5Value: "7000 zł",
    price6Value: "160 zł",
    price7Label: "Jazdy dodatkowe dla osób spoza AUTO-START",
    price7Value: "160 zł",
    price8Label: "Plac egzaminacyjny WORD",
    price8Value: "40 zł / 25 minut",
    whyEyebrow: "Kameralna szkoła",
    whyTitle: "Spokojniej, uważniej, bliżej kursanta",
    whyIntro:
      "AUTO-START nie działa jak duża, anonimowa szkoła. Tu ważny jest kontakt, jasne tłumaczenie i przygotowanie, które daje więcej pewności za kierownicą.",
    whyCard1Title: "Kameralna skala",
    whyCard1Text: "Mniej chaosu, więcej uwagi dla kursanta i łatwiejszy kontakt w trakcie kursu.",
    whyCard2Title: "Indywidualne podejście",
    whyCard2Text:
      "Każdy uczy się inaczej. Tempo jazd i sposób tłumaczenia są dopasowane do Twoich postępów.",
    whyCard3Title: "Spokojne tłumaczenie",
    whyCard3Text:
      "Dobra nauka jazdy nie polega na krzyku. Ważne są spokój, cierpliwość i jasne wskazówki.",
    whyCard4Title: "Terminy do uzgodnienia",
    whyCard4Text: "Łatwiej dopasować jazdy do pracy, szkoły, studiów i codziennych obowiązków.",
    whyCard5Title: "Ćwiczenie pod WORD",
    whyCard5Text: "Ćwiczysz sytuacje, które naprawdę pojawiają się w ruchu miejskim i podczas egzaminu.",
    whyCard6Title: "Doświadczony instruktor",
    whyCard6Text:
      "Szkolenie prowadzone jest przez egzaminatora kandydatów na kierowców kat. B i instruktora techniki jazdy.",
    reviewsEyebrow: "Opinie kursantów",
    reviewsTitle: "Kilka słów od osób po jazdach",
    reviewsIntro:
      "Krótkie fragmenty publicznych opinii z serwisu SuperPrawoJazdy.pl. Pełne wpisy można przeczytać u źródła.",
    reviewsCta: "Przeczytaj więcej opinii",
    review1Quote: "„Instruktor cudowny, miły, bardzo cierpliwy człowiek.”",
    review2Quote: "„Pan Zenon najlepszy instruktor!!”",
    review3Quote: "„Wszystko spokojnie tłumaczy.”",
    reviewSource: "SuperPrawoJazdy.pl",
    processEyebrow: "Przebieg kursu",
    processTitle: "Kurs po kolei, od zapisu do\u00a0WORD",
    processIntro:
      "Najpierw formalności, potem teoria, jazdy i przygotowanie do egzaminu. Wiesz, co zrobić na każdym etapie.",
    process1Title: "Kontakt i zapis",
    process1Text: "Dzwonisz lub piszesz, a my wyjaśniamy najbliższe terminy i dostępne formy kursu.",
    process2Title: "Badanie lekarskie",
    process2Text: "Przed rozpoczęciem kursu potrzebujesz orzeczenia od lekarza.",
    process3Title: "Numer PKK",
    process3Text: "Z profilem kandydata na kierowcę możemy formalnie rozpocząć szkolenie.",
    process4Title: "Teoria",
    process4Text: "Poznajesz przepisy, zasady bezpieczeństwa i sytuacje, które spotkasz na drodze.",
    process5Title: "Jazdy praktyczne",
    process5Text: "Ćwiczysz miasto, plac manewrowy i zadania podobne do egzaminacyjnych.",
    process6Title: "Egzamin wewnętrzny",
    process6Text: "Sprawdzamy, co jest już pewne, a co warto jeszcze spokojnie dopracować.",
    process7Title: "WORD",
    process7Text: "Na końcu zapisujesz się na egzamin państwowy i podchodzisz do niego bez chaosu.",
    audienceEyebrow: "Komu pomagamy",
    audienceTitle: "Różne początki, spokojna nauka",
    audienceIntro:
      "Nie musisz przychodzić na kurs z pewnością siebie. Wystarczy, że chcesz nauczyć się jeździć mądrze i bezpiecznie.",
    audienceClosing:
      "Spokojnie. Nauka jazdy to proces — od tego jest instruktor, żeby przeprowadzić Cię przez niego krok po kroku.",
    audience1: "Dla osób początkujących",
    audience2: "Dla uczniów i studentów",
    audience3: "Dla osób, które stresują się jazdą",
    audience4: "Dla osób wracających po przerwie",
    audience5: "Dla osób przed egzaminem WORD",
    audience6: "Dla osób potrzebujących jazd doszkalających",
    audience1Desc: "Zaczynamy od podstaw i spokojnie budujemy pewność za kierownicą.",
    audience2Desc: "Pomagamy dopasować teorię i jazdy do planu zajęć.",
    audience3Desc: "Tempo nauki dobieramy tak, żeby było miejsce na pytania i powtórki.",
    audience4Desc: "Odświeżamy manewry, ruch miejski i nawyki potrzebne w codziennej jeździe.",
    audience5Desc: "Porządkujemy najważniejsze elementy i pracujemy nad spokojem w trasie.",
    audience6Desc: "Umawiasz konkretny zakres jazd: parkowanie, trasy, plac albo jazdę miejską.",
    carsEyebrow: "Auto do nauki",
    carsTitle: "Samochody szkoleniowe",
    carsText:
      "Jazdy praktyczne odbywają się na samochodach Toyota Yaris. To zwrotne, wygodne auta miejskie, które dobrze sprawdzają się podczas nauki manewrów, parkowania i jazdy po Szczecinie.",
    carsNote:
      "Ten model jest wykorzystywany także podczas egzaminu, więc sytuacja może być bardziej znajoma. Bez obietnic — po prostu mniej nowych bodźców w ważnym dniu.",
    galleryAria: "Przykładowe ujęcia samochodów szkoleniowych",
    galleryAlt1: "Samochód szkoleniowy Toyota Yaris z oznaczeniem AUTO-START widoczny z przodu.",
    galleryAlt2: "Boczny widok samochodu szkoleniowego z tablicą L.",
    galleryAlt3: "Wnętrze i kokpit samochodu szkoleniowego.",
    galleryAlt4: "Jazda miejska po Szczecinie podczas kursu.",
    galleryAlt5: "Plac manewrowy do ćwiczenia zadań egzaminacyjnych.",
    galleryCaption1: "Toyota Yaris z oznaczeniem AUTO-START",
    galleryCaption2: "Boczny widok z tablicą L",
    galleryCaption3: "Wnętrze i kokpit",
    galleryCaption4: "Jazda miejska w Szczecinie",
    galleryCaption5: "Plac manewrowy",
    contactEyebrow: "Zapisy i pytania",
    contactTitle: "Porozmawiajmy o kursie",
    contactIntro:
      "Masz pytanie o kurs, terminy albo jazdy doszkalające? Najprościej zadzwoń — spokojnie wyjaśnimy, od czego zacząć.",
    contactCall: "Zadzwoń",
    contactEmail: "Napisz e-mail",
    contactMap: "Otwórz mapę",
    contactName: "AUTO-START Ośrodek Szkolenia Kierowców",
    contactOfficeLabel: "Biuro i sala wykładowa:",
    contactAreaLabel: "Plac manewrowy:",
    contactPhoneLabel: "Telefon:",
    contactEmailLabel: "E-mail:",
    contactHoursLabel: "Godziny otwarcia biura:",
    contactHours: "Poniedziałek: 15:00–18:00<br>Środa: 15:00–18:00<br>Piątek: 15:00–18:00",
    footerTagline: "Ośrodek Szkolenia Kierowców<br>Prawo jazdy kat. B — Szczecin",
    footerOffer: "Kursy i ceny",
    footerPricing: "Dlaczego my",
    footerReviews: "Opinie",
    footerToyota: "Samochody",
    footerContact: "Kontakt",
  },
  en: {
    metaTitle: "AUTO-START Szczecin — Category B Driving Lessons",
    metaDescription:
      "Small driving school in Szczecin offering Category B driving lessons on Toyota Yaris, individual approach, calm instruction and practical exam preparation.",
    ogTitle: "AUTO-START Szczecin — Category B Driving Lessons",
    ogDescription:
      "Small driving school in Szczecin. Category B courses, Toyota Yaris cars, small groups and an individual approach.",
    skipLink: "Skip to content",
    navAria: "Main navigation",
    footerNavAria: "Footer navigation",
    langAria: "Language selection",
    menuToggle: "Open menu",
    menuClose: "Close menu",
    brandAlt: "AUTO-START Driving School",
    brandSub: "Driving School",
    navOffer: "Courses and prices",
    navPricing: "Why us",
    navReviews: "Reviews",
    navToyota: "Cars",
    navProcess: "Course path",
    navContact: "Contact",
    headerCall: "Call: 662 321 321",
    heroEyebrow: "AUTO-START · Szczecin · Category B",
    heroTitle: "Category B driving lessons in Szczecin",
    heroLead:
      "A small driving school with a calm learning rhythm and practical preparation for independent driving.",
    heroSupport:
      "Lesson times are fitted around your week, and harder elements are practised without rush.",
    heroPrimary: "Call now",
    heroSecondary: "Courses and prices",
    heroImageAlt: "AUTO-START learner car with a learner driver, instructor and an L sign on the roof.",
    heroImageCaption:
      "Lessons are held on Toyota Yaris. A familiar car can make the exam day feel calmer.",
    offerEyebrow: "Courses and prices",
    offerTitle: "Choose your pace",
    offerIntro:
      "The key details are in one place: course format, learning rhythm and current price.",
    offerCard1Title: "Standard Category B course",
    offerCard1Text:
      "30 hours of theory and 30 hours of practice. Learning materials and the internal exam are included in the course price.",
    offerCard2Title: "Extended course",
    offerCard2Text:
      "The standard course plus 10 additional practical driving hours. A good choice if you want more time behind the wheel.",
    offerCard3Title: "Individual course",
    offerCard3Text: "For people who need a calmer pace, more flexibility or a more personal approach.",
    offerCard4Title: "Express course",
    offerCard4Text: "An intensive course format for people who want to complete the training faster.",
    offerCard5Title: "Weekend course",
    offerCard5Text:
      "Theory classes on Friday, Saturday and Sunday — convenient for people who work or study.",
    offerCard6Title: "Additional driving lessons",
    offerCard6Text:
      "Extra or pre-exam checking lessons. Refresher lessons can also be done in the client’s car.",
    offerNote:
      "Learning support includes materials, textbooks, access code to online tests and computer programs for exam practice.",
    extraPricesAria: "Additional prices",
    pricingCta: "Ask about the next course",
    price1Value: "4600 zł",
    price2Value: "6000 zł",
    price3Value: "5000 zł",
    price4Value: "5000 zł",
    price5Value: "7000 zł",
    price6Value: "160 zł",
    price7Label: "Additional lessons for people outside AUTO-START",
    price7Value: "160 zł",
    price8Label: "WORD exam maneuvering area",
    price8Value: "40 zł / 25 minutes",
    whyEyebrow: "Small local school",
    whyTitle: "Calmer, clearer, closer to the learner",
    whyIntro:
      "AUTO-START is not a large, anonymous school. The focus is on personal contact, clear explanations and preparation that builds more confidence behind the wheel.",
    whyCard1Title: "Small scale",
    whyCard1Text: "Less chaos, more attention for the learner and easier contact during the course.",
    whyCard2Title: "Individual approach",
    whyCard2Text: "Everyone learns differently. The pace and explanations are adjusted to your progress.",
    whyCard3Title: "Calm explanations",
    whyCard3Text:
      "Good driving lessons are not about pressure. Calm guidance, patience and clear feedback matter.",
    whyCard4Title: "Dates agreed together",
    whyCard4Text:
      "It is easier to fit driving lessons around work, school, studies and everyday life.",
    whyCard5Title: "Practice for WORD",
    whyCard5Text:
      "You practice real city traffic situations and tasks that matter during the driving exam.",
    whyCard6Title: "Experienced instructor",
    whyCard6Text:
      "Training is provided by a Category B driving examiner and driving technique instructor.",
    reviewsEyebrow: "Learner reviews",
    reviewsTitle: "A few words from people after lessons",
    reviewsIntro:
      "Short translated excerpts from public reviews on SuperPrawoJazdy.pl. Full reviews are available at the source.",
    reviewsCta: "Read more reviews",
    review1Quote: "“A wonderful, kind and very patient instructor.”",
    review2Quote: "“Mr Zenon is the best instructor.”",
    review3Quote: "“Explains everything calmly.”",
    reviewSource: "SuperPrawoJazdy.pl",
    processEyebrow: "Course path",
    processTitle: "The course step by step, from booking to WORD",
    processIntro:
      "First the formalities, then theory, driving lessons and exam preparation. You know what to do at each stage.",
    process1Title: "Contact and registration",
    process1Text: "You call or write to us, and we explain available dates and course options.",
    process2Title: "Medical check",
    process2Text: "Before starting the course, you need a medical certificate.",
    process3Title: "PKK number",
    process3Text: "With your Driver Candidate Profile, the training can formally begin.",
    process4Title: "Theory",
    process4Text: "You learn traffic rules, safety principles and situations you will meet on the road.",
    process5Title: "Practical lessons",
    process5Text: "You practise city driving, the maneuvering area and exam-like tasks.",
    process6Title: "Internal exam",
    process6Text: "We check what already feels solid and what still needs calm practice.",
    process7Title: "WORD",
    process7Text: "At the end, you register for the state driving exam and approach it with a clear plan.",
    audienceEyebrow: "Who we help",
    audienceTitle: "Different starting points, calm learning",
    audienceIntro:
      "You do not need to start the course full of confidence. It is enough that you want to learn to drive safely and sensibly.",
    audienceClosing:
      "Take it calmly. Learning to drive is a process — the instructor is there to guide you through it step by step.",
    audience1: "Complete beginners",
    audience2: "Students and young learners",
    audience3: "People who feel stressed behind the wheel",
    audience4: "People returning after a break",
    audience5: "People before the WORD exam",
    audience6: "People who need refresher driving lessons",
    audience1Desc: "We start with the basics and build confidence behind the wheel calmly.",
    audience2Desc: "We help fit theory and driving lessons around your weekly schedule.",
    audience3Desc: "The pace leaves room for questions, repetition and calmer practice.",
    audience4Desc: "We refresh maneuvers, city driving and everyday driving habits.",
    audience5Desc: "We organize the key tasks and work on calm focus during the route.",
    audience6Desc: "You choose the focus: parking, routes, maneuvering area or city driving.",
    carsEyebrow: "Training car",
    carsTitle: "Training cars",
    carsText:
      "Practical driving lessons are carried out on Toyota Yaris cars. They are compact, comfortable city cars that work well for learning maneuvers, parking and driving around Szczecin.",
    carsNote:
      "This model is also used during the exam, so the situation may feel more familiar. No promises — simply fewer new details to process on an important day.",
    galleryAria: "Example views of training cars",
    galleryAlt1: "Toyota Yaris learner car with AUTO-START branding shown from the front.",
    galleryAlt2: "Side view of a learner car with an L sign.",
    galleryAlt3: "Interior and dashboard of a learner car.",
    galleryAlt4: "City driving in Szczecin during the course.",
    galleryAlt5: "Maneuvering area for practicing exam tasks.",
    galleryCaption1: "Toyota Yaris with AUTO-START branding",
    galleryCaption2: "Side view with an L sign",
    galleryCaption3: "Interior and dashboard",
    galleryCaption4: "City driving in Szczecin",
    galleryCaption5: "Maneuvering area",
    contactEyebrow: "Booking and questions",
    contactTitle: "Let’s talk about your course",
    contactIntro:
      "Do you have a question about the course, dates or extra driving lessons? The easiest way is to call — we will calmly explain where to start.",
    contactCall: "Call",
    contactEmail: "Send e-mail",
    contactMap: "Open map",
    contactName: "AUTO-START Driving School",
    contactOfficeLabel: "Office and theory classroom:",
    contactAreaLabel: "Maneuvering area:",
    contactPhoneLabel: "Phone:",
    contactEmailLabel: "E-mail:",
    contactHoursLabel: "Office opening hours:",
    contactHours: "Monday: 15:00–18:00<br>Wednesday: 15:00–18:00<br>Friday: 15:00–18:00",
    footerTagline: "Driving School<br>Category B driving lessons — Szczecin",
    footerOffer: "Courses and prices",
    footerPricing: "Why us",
    footerReviews: "Reviews",
    footerToyota: "Cars",
    footerContact: "Contact",
  },
};

const html = document.documentElement;
const menuToggle = document.querySelector("[data-menu-toggle]");
const nav = document.querySelector("#site-nav");
const navLinks = [...document.querySelectorAll('a[href^="#"]')];
const langButtons = [...document.querySelectorAll("[data-lang]")];

function safeStorageGet(key) {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

function safeStorageSet(key, value) {
  try {
    localStorage.setItem(key, value);
  } catch {
    // localStorage can be unavailable in strict privacy modes.
  }
}

function setMeta(name, content, property = false) {
  const selector = property ? `meta[property="${name}"]` : `meta[name="${name}"]`;
  const tag = document.querySelector(selector);
  if (tag) tag.setAttribute("content", content);
}

function applyLanguage(lang) {
  const dictionary = translations[lang] || translations.pl;

  html.lang = lang;
  document.title = dictionary.metaTitle;
  setMeta("description", dictionary.metaDescription);
  setMeta("og:title", dictionary.ogTitle, true);
  setMeta("og:description", dictionary.ogDescription, true);

  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const value = dictionary[element.dataset.i18n];
    if (value) element.textContent = value;
  });

  document.querySelectorAll("[data-i18n-html]").forEach((element) => {
    const value = dictionary[element.dataset.i18nHtml];
    if (value) element.innerHTML = value;
  });

  document.querySelectorAll("[data-i18n-alt]").forEach((element) => {
    const value = dictionary[element.dataset.i18nAlt];
    if (value) element.setAttribute("alt", value);
  });

  document.querySelectorAll("[data-i18n-aria-label]").forEach((element) => {
    const value = dictionary[element.dataset.i18nAriaLabel];
    if (value) element.setAttribute("aria-label", value);
  });

  langButtons.forEach((button) => {
    const isActive = button.dataset.lang === lang;
    button.classList.toggle("is-active", isActive);
    button.setAttribute("aria-pressed", String(isActive));
  });

  safeStorageSet(STORAGE_KEY, lang);
  updateMenuLabel();
}

function updateMenuLabel() {
  const lang = html.lang === "en" ? "en" : "pl";
  const dictionary = translations[lang];
  const label = menuToggle?.querySelector(".sr-only");
  const isOpen = menuToggle?.getAttribute("aria-expanded") === "true";
  if (label) label.textContent = isOpen ? dictionary.menuClose : dictionary.menuToggle;
}

function closeMenu() {
  nav?.classList.remove("is-open");
  document.body.classList.remove("menu-open");
  menuToggle?.setAttribute("aria-expanded", "false");
  updateMenuLabel();
}

function toggleMenu() {
  const isOpen = menuToggle?.getAttribute("aria-expanded") === "true";
  nav?.classList.toggle("is-open", !isOpen);
  document.body.classList.toggle("menu-open", !isOpen);
  menuToggle?.setAttribute("aria-expanded", String(!isOpen));
  updateMenuLabel();
}

function setupReveals() {
  const items = [...document.querySelectorAll(".reveal")];
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (!("IntersectionObserver" in window) || reducedMotion) {
    items.forEach((item) => item.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { rootMargin: "0px 0px -12% 0px", threshold: 0.08 },
  );

  items.forEach((item) => observer.observe(item));
}

function setupActiveNav() {
  const sections = [...document.querySelectorAll("main section[id]")];

  if (!("IntersectionObserver" in window)) return;

  const observer = new IntersectionObserver(
    (entries) => {
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

      if (!visible) return;

      document.querySelectorAll(".nav a").forEach((link) => {
        link.classList.toggle("is-active", link.getAttribute("href") === `#${visible.target.id}`);
      });
    },
    {
      rootMargin: "-24% 0px -58% 0px",
      threshold: [0.08, 0.18, 0.32],
    },
  );

  sections.forEach((section) => observer.observe(section));
}

menuToggle?.addEventListener("click", toggleMenu);

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    if (link.closest(".nav")) closeMenu();
  });
});

langButtons.forEach((button) => {
  button.addEventListener("click", () => applyLanguage(button.dataset.lang));
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeMenu();
});

document.addEventListener("click", (event) => {
  const clickedInsideHeader = event.target.closest("[data-header]");
  if (!clickedInsideHeader) closeMenu();
});

document.querySelector("[data-year]").textContent = new Date().getFullYear();
applyLanguage(safeStorageGet(STORAGE_KEY) === "en" ? "en" : "pl");
setupReveals();
setupActiveNav();
