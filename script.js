document.getElementById("year").textContent = new Date().getFullYear();

// Scroll-linked parallax depth
const parallaxEls = document.querySelectorAll(".parallax-photo");
const updateParallax = () => {
  const vh = window.innerHeight;
  parallaxEls.forEach((el) => {
    const rect = el.parentElement.getBoundingClientRect();
    const speed = Number(el.dataset.speed || 0.15);
    const offset = (rect.top - vh * 0.5) * speed;
    el.style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0)`;
  });
};
window.addEventListener("scroll", updateParallax, { passive: true });
updateParallax();

// Mandate category tabs + corridor filter pills
let activeCategory = "all";
let activeCorridor = "all";

const tabs = document.querySelectorAll(".tab");
const pills = document.querySelectorAll(".pill");
const listings = document.querySelectorAll(".listing-card");

const applyFilters = () => {
  listings.forEach((card) => {
    const catOk = activeCategory === "all" || card.dataset.category === activeCategory;
    const corOk = activeCorridor === "all" || card.dataset.corridor === activeCorridor;
    card.classList.toggle("is-hidden", !(catOk && corOk));
  });
};

tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    activeCategory = tab.dataset.filter;
    tabs.forEach((t) => t.classList.toggle("is-active", t === tab));
    applyFilters();
  });
});

pills.forEach((pill) => {
  pill.addEventListener("click", () => {
    activeCorridor = pill.dataset.corridor;
    pills.forEach((p) => p.classList.toggle("is-active", p === pill));
    applyFilters();
  });
});

// Mandate Spec Modal
const SPECS = {
  villas: {
    category: "Residential • Bangalore",
    title: "Villas & Duplexes",
    desc: "Advisory, acquisition, resale, and leasing for independent villas and gated duplex residences.",
    points: ["Title & approval verification", "Micro-market pricing benchmarks", "End-to-end negotiation & closure"]
  },
  plots: {
    category: "Residential • Bangalore",
    title: "Apartments, Houses & Plots",
    desc: "Curated residential plots, independent houses, and ready or under-construction apartments.",
    points: ["Growth-corridor shortlisting", "Developer & layout diligence", "Documentation coordination"]
  },
  office: {
    category: "Commercial • Pan-India",
    title: "Office Spaces, Retail & Co-Living",
    desc: "Leasing and acquisition mandates for corporate headquarters, high-street retail, and managed living.",
    points: ["Tenant & landlord representation", "Floor-plate efficiency review", "Lease structuring support"]
  },
  bts: {
    category: "Commercial • Pan-India",
    title: "Warehouses, Logistics & BTS",
    desc: "Built-to-suit developments and industrial land sourcing aligned with supply-chain hubs.",
    points: ["Highway & arterial connectivity", "Power, zoning & compliance checks", "Turnkey partner alignment"]
  },
  institutional: {
    category: "Commercial • Pan-India",
    title: "Hotels & Hospitals",
    desc: "Specialized sourcing and transaction advisory for hospitality and healthcare operators.",
    points: ["Frontage & catchment analysis", "Asset repositioning support", "Confidential mandate handling"]
  },
  land: {
    category: "Advisory • Bangalore & India",
    title: "Land & Capital Mandates",
    desc: "Strategic land aggregation, joint developments, and long-horizon capital deployment.",
    points: ["Macro corridor research", "Structuring & stakeholder alignment", "Execution oversight"]
  }
};

const specModal = document.getElementById("specModal");
const briefModal = document.getElementById("briefModal");
let lastSpecTitle = "";

document.querySelectorAll("[data-spec]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const item = SPECS[btn.dataset.spec];
    if (!item) return;
    lastSpecTitle = item.title;
    document.getElementById("specCategory").textContent = item.category;
    document.getElementById("specTitle").textContent = item.title;
    document.getElementById("specDesc").textContent = item.desc;
    const list = document.getElementById("specPoints");
    list.innerHTML = item.points.map((pt) => `<li>${pt}</li>`).join("");
    specModal.hidden = false;
  });
});

document.querySelectorAll("[data-close-modal]").forEach((el) => {
  el.addEventListener("click", () => {
    specModal.hidden = true;
  });
});

const openBrief = (presetCategory) => {
  const select = document.querySelector('#briefForm select[name="category"]');
  if (presetCategory && select) {
    const match = Array.from(select.options).find((o) =>
      presetCategory.toLowerCase().includes(o.value.toLowerCase().split(" ")[0])
    );
    if (match) select.value = match.value;
  }
  briefModal.hidden = false;
};

document.getElementById("openModalBtn").addEventListener("click", () => openBrief());
document.getElementById("openModalBtnAlt").addEventListener("click", () => openBrief());
document.getElementById("specInquireBtn").addEventListener("click", () => {
  specModal.hidden = true;
  openBrief(lastSpecTitle);
});

document.querySelectorAll("[data-close-brief]").forEach((el) => {
  el.addEventListener("click", () => {
    briefModal.hidden = true;
  });
});

document.getElementById("briefForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const data = new FormData(e.currentTarget);
  const subject = encodeURIComponent(
    `V2B Reality's Mandate Inquiry — ${data.get("category")} (${data.get("name")})`
  );
  const body = encodeURIComponent(
    [
      `Name / Organization: ${data.get("name")}`,
      `Category: ${data.get("category")}`,
      `Corridor & Timeline: ${data.get("corridor") || "Not specified"}`,
      `Notes: ${data.get("notes") || "Not specified"}`
    ].join("\n")
  );
  window.location.href = `mailto:v2brealtyprivatelimited@gmail.com?subject=${subject}&body=${body}`;
});
