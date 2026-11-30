// Sticky navbar scroll state & mobile drawer
const navbar = document.getElementById('navbar');
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');

window.addEventListener('scroll', () => {
  if (window.scrollY > 30) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

navToggle.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  navToggle.setAttribute('aria-expanded', String(isOpen));
});

navLinks.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
  });
});

// Helper: convert Western digits to Bengali digits for display
const bnDigits = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];
function toBn(num, pad = 2) {
  const str = String(num).padStart(pad, '0');
  return str.replace(/\d/g, (d) => bnDigits[Number(d)]);
}

// Live Countdown to Dec 1, 2026 18:30:00 (UTC+06:00 Bangladesh Standard Time)
const departureTime = new Date('2026-12-01T18:30:00+06:00').getTime();
const cdDays = document.getElementById('cdDays');
const cdHours = document.getElementById('cdHours');
const cdMinutes = document.getElementById('cdMinutes');
const cdSeconds = document.getElementById('cdSeconds');
const countdownLabel = document.getElementById('countdownLabel');
const countdownGrid = document.getElementById('countdownGrid');

function updateCountdown() {
  const now = Date.now();
  const diff = departureTime - now;

  if (diff <= 0) {
    countdownLabel.textContent = '🎉 যাত্রা শুরু হয়েছে! সবার জন্য নিরাপদ ও আনন্দময় ভ্রমণের শুভকামনা।';
    countdownGrid.style.display = 'none';
    return;
  }

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  cdDays.textContent = toBn(days);
  cdHours.textContent = toBn(hours);
  cdMinutes.textContent = toBn(minutes);
  cdSeconds.textContent = toBn(seconds);
}

updateCountdown();
setInterval(updateCountdown, 1000);

// Day-by-Day Itinerary Filter Tabs
const dayTabs = document.querySelectorAll('.day-tab');
const dayCards = document.querySelectorAll('.day-card');
const timelineGrid = document.getElementById('timelineGrid');

dayTabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    const selectedDay = tab.dataset.day;

    dayTabs.forEach((t) => {
      t.classList.remove('active');
      t.setAttribute('aria-selected', 'false');
    });
    tab.classList.add('active');
    tab.setAttribute('aria-selected', 'true');

    if (selectedDay === 'all') {
      timelineGrid.classList.remove('single-view');
      dayCards.forEach((card) => card.classList.remove('hidden'));
    } else {
      timelineGrid.classList.add('single-view');
      dayCards.forEach((card) => {
        card.classList.toggle('hidden', card.dataset.day !== selectedDay);
      });
    }
  });
});

// Marine Drive 9 Spots Explorer
const spotsData = [
  {
    badge: 'পয়েন্ট ১ / ৯',
    title: 'ইনানী বিচ (Inani Beach)',
    desc: 'মেরিন ড্রাইভ যাত্রাপথের অন্যতম জনপ্রিয় প্রবালসমৃদ্ধ সৈকত। পাথুরে সৈকত ও বঙ্গোপসাগরের নীল জলরাশির অপূর্ব মেলবন্ধন।',
    image: 'assets/spot-1-inani.jpg',
    captionTag: '🌊 পয়েন্ট ১ / ৯ • প্রবালসমৃদ্ধ সৈকত'
  },
  {
    badge: 'পয়েন্ট ২ / ৯',
    title: 'ঝাউবন (Jhau Bon)',
    desc: 'সমুদ্রতীর ঘেঁষে সারি সারি সবুজ ঝাউগাছের ছায়াঘেরা মনোরম পরিবেশ—ছবি তোলা ও হালকা বিশ্রামের দারুণ জায়গা।',
    image: 'assets/spot-2-jhaubon.jpg',
    captionTag: '🌲 পয়েন্ট ২ / ৯ • ছায়াঘেরা ঝাউবন'
  },
  {
    badge: 'পয়েন্ট ৩ / ৯',
    title: 'পাটোয়ারটেক (Patuartek)',
    desc: 'প্রাকৃতিক পাথর ও নীল সমুদ্রের দৃষ্টিনন্দন পয়েন্ট। ৩,৫০০ টাকার সাধারণ বাজেটে সাধারণত এখান পর্যন্তই যাওয়া হয়।',
    image: 'assets/spot-3-patuartek.jpg',
    captionTag: '🪨 পয়েন্ট ৩ / ৯ • পাথর ও পাহাড়ের তট'
  },
  {
    badge: 'পয়েন্ট ৪ / ৯',
    title: 'সাম্পান চর (Sampan Char)',
    desc: 'সৈকতের তীরে রঙিন সাম্পান নৌকা ও শান্ত ঢেউয়ের মনোমুগ্ধকর দৃশ্য।',
    image: 'assets/spot-4-sampan.jpg',
    captionTag: '⛵ পয়েন্ট ৪ / ৯ • ঐতিহ্যবাহী সাম্পান'
  },
  {
    badge: 'পয়েন্ট ৫ / ৯',
    title: 'কাঁকড়া বিচ (Kakra Beach)',
    desc: 'পরিচ্ছন্ন বালুকাবেলা ও লাল কাঁকড়ার বিচরণের জন্য পরিচিত শান্ত সমুদ্রতট।',
    image: 'assets/spot-5-kakra.svg',
    captionTag: '🦀 পয়েন্ট ৫ / ৯ • লাল কাঁকড়ার সৈকত'
  },
  {
    badge: 'পয়েন্ট ৬ / ৯',
    title: 'লেবুর চর (Lebu Char)',
    desc: 'সমুদ্র ও পাহাড়ের পাশাপাশি অবস্থান এবং নির্মল প্রাকৃতিক আবহের অন্যতম আকর্ষণীয় স্পট।',
    image: 'assets/spot-6-lebu.svg',
    captionTag: '🌴 পয়েন্ট ৬ / ৯ • সবুজ উপকূল ও সাগর'
  },
  {
    badge: 'পয়েন্ট ৭ / ৯',
    title: 'মেজর সিনহা সংশ্লিষ্ট স্থান',
    desc: 'মেরিন ড্রাইভ রোডের শামলাপুর এলাকায় অবস্থিত ঐতিহাসিক ও স্মৃতিবিজড়িত স্থান।',
    image: 'assets/marine-drive.jpg',
    captionTag: '🚙 পয়েন্ট ৭ / ৯ • মেরিন ড্রাইভ রুট'
  },
  {
    badge: 'পয়েন্ট ৮ / ৯ • মূল লক্ষ্য',
    title: 'শাহপরীর দ্বীপ (Shahpari Island)',
    desc: 'বাংলাদেশের সর্বদক্ষিণ প্রান্ত! এখান থেকে মিয়ানমারের পাহাড়গুলোও স্পষ্টভাবে দেখা যায়।',
    image: 'assets/spot-8-shahpari.svg',
    captionTag: '🏝️ পয়েন্ট ৮ / ৯ • বাংলাদেশের সর্বদক্ষিণ প্রান্ত'
  },
  {
    badge: 'পয়েন্ট ৯ / ৯',
    title: 'টেকনাফ জিরো পয়েন্ট ও আশপাশের অন্যান্য দর্শনীয় স্থান',
    desc: 'টেকনাফ জিরো পয়েন্ট এবং মেরিন ড্রাইভ ও টেকনাফ অঞ্চলের আশপাশের অন্যান্য দর্শনীয় স্থান।',
    image: 'assets/spot-9-teknaf.svg',
    captionTag: '📍 পয়েন্ট ৯ / ৯ • টেকনাফ জিরো পয়েন্ট'
  }
];

const spotChips = document.querySelectorAll('.spot-chip');
const spotBadge = document.getElementById('spotBadge');
const spotTitle = document.getElementById('spotTitle');
const spotDesc = document.getElementById('spotDesc');
const spotImage = document.getElementById('spotImage');
const spotCaptionTag = document.getElementById('spotCaptionTag');
const spotCaptionTitle = document.getElementById('spotCaptionTitle');

spotChips.forEach((chip) => {
  chip.addEventListener('click', () => {
    const idx = Number(chip.dataset.spot);
    const info = spotsData[idx];
    if (!info) return;

    spotChips.forEach((c) => c.classList.remove('active'));
    chip.classList.add('active');

    spotBadge.textContent = info.badge;
    spotTitle.textContent = info.title;
    spotDesc.textContent = info.desc;
    spotCaptionTag.textContent = info.captionTag;
    spotCaptionTitle.textContent = info.title;

    if (spotImage && spotImage.getAttribute('src') !== info.image) {
      spotImage.classList.add('fading');
      setTimeout(() => {
        spotImage.src = info.image;
        spotImage.alt = info.title;
        spotImage.classList.remove('fading');
      }, 130);
    }
  });
});

// Interactive Student Readiness Checklist (persisted in localStorage)
const STORAGE_KEY = 'mbstu_ict_tour_2026_checklist';
const checkboxes = document.querySelectorAll('#checklistItems input[type="checkbox"]');
const progressText = document.getElementById('progressText');
const progressFill = document.getElementById('progressFill');

function loadChecklist() {
  let saved = {};
  try {
    saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
  } catch {
    saved = {};
  }

  checkboxes.forEach((cb) => {
    cb.checked = Boolean(saved[cb.dataset.key]);
  });
  updateChecklistProgress();
}

function updateChecklistProgress() {
  const total = checkboxes.length;
  const done = Array.from(checkboxes).filter((cb) => cb.checked).length;
  const pct = Math.round((done / total) * 100);

  progressText.textContent = `${toBn(done, 1)} / ${toBn(total, 1)} সম্পন্ন`;
  progressFill.style.width = `${pct}%`;
}

checkboxes.forEach((cb) => {
  cb.addEventListener('change', () => {
    const state = {};
    checkboxes.forEach((item) => {
      state[item.dataset.key] = item.checked;
    });
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage errors in restricted browsing modes
    }
    updateChecklistProgress();
  });
});

loadChecklist();
