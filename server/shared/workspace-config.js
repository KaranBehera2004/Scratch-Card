// Business structure and feature switches, shared by the API and the dashboard.
// A super administrator chooses both for each business; labels, navigation,
// card creation and validation all derive from these definitions.

// Storage keeps its historical names: `departments` hold the parent level
// (brands or branches) and `branches` hold the units that own coupons and staff.
export const STRUCTURE_OPTIONS = [
  {
    value: "brand-only", label: "Brand only",
    parent: "", unit: "Brand", unitPlural: "Brands", units: "brands",
    description: "One level of brands. Each brand has its own coupons and staff.",
  },
  {
    value: "brand-department", label: "Brand & Department",
    parent: "Brand", parentPlural: "Brands", unit: "Department", unitPlural: "Departments", units: "brands and departments",
    description: "Brands, each with its own departments.",
  },
  {
    value: "department-only", label: "Department only",
    parent: "", unit: "Department", unitPlural: "Departments", units: "departments",
    description: "One level of departments. Each department has its own coupons and staff.",
  },
  {
    value: "branch-only", label: "Branch only",
    parent: "", unit: "Branch", unitPlural: "Branches", units: "branches",
    description: "One level of branches. Each branch has its own coupons and staff.",
  },
  {
    value: "branch-department", label: "Branch & Department",
    parent: "Branch", parentPlural: "Branches", unit: "Department", unitPlural: "Departments", units: "branches and departments",
    description: "Branches, each with its own departments.",
  },
];
export const STRUCTURE_MODES = STRUCTURE_OPTIONS.map((option) => option.value);
export const DEFAULT_STRUCTURE_MODE = "brand-department";

export function resolveStructureMode(business) {
  const mode = business?.structureMode;
  if (business?.structureConfirmed && STRUCTURE_MODES.includes(mode)) return mode;
  if (mode === "brand-only" || mode === "branch-only") return mode;
  // Before structures could be chosen, every two-level workspace was shown as
  // Brand & Department, whatever placeholder value was stored with it.
  return DEFAULT_STRUCTURE_MODE;
}
export const structureOption = (mode) =>
  STRUCTURE_OPTIONS.find((option) => option.value === mode)
  || STRUCTURE_OPTIONS.find((option) => option.value === DEFAULT_STRUCTURE_MODE);
// One visible level. Brand only still stores one internal unit per brand.
export const isSingleLevel = (mode) => !structureOption(mode).parent;
// Units with no parent level at all.
export const isFlatStructure = (mode) => mode === "department-only" || mode === "branch-only";

// Workspace permissions limit the business's own accounts; super administrators
// keep full access to them. Every other group defines what the business's
// scratch cards can do, whoever creates them.
export const FEATURE_GROUPS = [
  {
    id: "workspace",
    title: "Workspace pages & permissions",
    description: "What the business's own accounts can open and change. Super administrators keep full access.",
    businessAccountsOnly: true,
    features: [
      { key: "couponsPage", label: "Coupons page", description: "See, filter and preview every coupon." },
      { key: "campaignsPage", label: "Campaigns page", description: "Compare scratch-card results by campaign." },
      { key: "structureManagement", label: "Manage structure", description: "Add, rename, pause and delete {units}." },
      { key: "staffManagement", label: "Staff logins", description: "Create and manage redemption staff accounts." },
      { key: "cardImageSettings", label: "Card image settings", description: "Upload the logos and middle image shown on cards." },
      { key: "profileEditing", label: "Edit business profile", description: "Change the business name, website and default colours." },
      { key: "couponExport", label: "Excel exports", description: "Download coupons, campaigns and structure lists." },
      { key: "couponDisable", label: "Disable coupons", description: "Turn unscratched coupons off and on again." },
      { key: "couponDeletion", label: "Delete coupons", description: "Remove coupons from the workspace." },
    ],
  },
  {
    id: "creation",
    title: "Scratch-card creation",
    description: "Options offered while creating cards. The server also ignores anything turned off here.",
    features: [
      { key: "singleCards", label: "Single scratch cards", description: "Create one card at a time for one customer." },
      { key: "bulkGeneration", label: "Bulk generation", description: "Generate up to 1,000 coupons in one batch." },
      { key: "whatsappDirectSend", label: "WhatsApp direct send", description: "Open the customer's WhatsApp chat right after creating a card." },
      { key: "whatsappPreviewImage", label: "WhatsApp preview image", description: "Attach an image to the WhatsApp link preview." },
      { key: "customCouponCodes", label: "Custom coupon codes", description: "Type a coupon code instead of always using a generated one." },
      { key: "claimLinks", label: "Claim links", description: "Add a website button customers can open after scratching." },
      { key: "expiryDates", label: "Expiry dates", description: "Set a date after which a coupon stops working." },
      { key: "campaignNames", label: "Campaign names", description: "Group cards into named campaigns." },
      { key: "cardLanguages", label: "Hindi & Telugu cards", description: "Create cards in Hindi or Telugu as well as English." },
      { key: "cardThemes", label: "Card colours & themes", description: "Choose theme presets and custom card colours." },
      { key: "scratchDesign", label: "Scratch layer design", description: "Customise the scratch layer's text, colours and image." },
      { key: "cardImages", label: "Logos & images on cards", description: "Show the brand logos and middle image on cards." },
      { key: "logoLayout", label: "Logo size & position", description: "Resize and drag the logos at the top of the card." },
    ],
  },
  {
    id: "experience",
    title: "Customer card page",
    description: "What customers see when they open a card. Applies to existing cards too.",
    features: [
      { key: "giftIntro", label: "Gift box intro", description: "A gift box opens before the card appears." },
      { key: "arrivalConfetti", label: "Arrival confetti", description: "Confetti and paper tickets fall when the card opens." },
      { key: "revealCelebration", label: "Reveal celebration", description: "Light burst and “Offer unlocked!” banner after scratching." },
      { key: "couponQr", label: "Coupon QR code", description: "Customers can show their code as a QR code." },
      { key: "couponCopy", label: "Copy code button", description: "Customers can copy their coupon code." },
      { key: "customerSharing", label: "Share buttons", description: "WhatsApp share and copy-link buttons below the card." },
    ],
  },
  {
    id: "redemption",
    title: "Redemption",
    description: "How staff confirm coupons at the counter.",
    features: [
      { key: "qrRedemption", label: "QR scanner for staff", description: "Staff can redeem by scanning the customer's QR code. Typing the code always works." },
    ],
  },
];
export const BUSINESS_FEATURES = FEATURE_GROUPS.flatMap((group) => group.features);
export const BUSINESS_ACCOUNT_FEATURES = FEATURE_GROUPS
  .filter((group) => group.businessAccountsOnly)
  .flatMap((group) => group.features.map((feature) => feature.key));
const FEATURE_KEYS = new Set(BUSINESS_FEATURES.map((feature) => feature.key));

// Everything is on unless a super administrator turned it off. Before feature
// switches existed, card images had their own business-level toggle.
export function resolveFeatures(business) {
  const saved = business?.features && typeof business.features === "object" ? business.features : {};
  return Object.fromEntries(BUSINESS_FEATURES.map(({ key }) => [key,
    typeof saved[key] === "boolean" ? saved[key]
      : key === "cardImages" ? business?.cardImagesEnabled !== false : true]));
}

// Returns the validated switches, or a message explaining what is wrong.
export function parseFeatureChanges(input) {
  if (!input || typeof input !== "object" || Array.isArray(input))
    return { error: "Send the business features as on/off switches." };
  const unknown = Object.keys(input).find((key) => !FEATURE_KEYS.has(key));
  if (unknown) return { error: `Unknown business feature: ${unknown}.` };
  const invalid = Object.keys(input).find((key) => typeof input[key] !== "boolean");
  if (invalid) return { error: `Turn ${invalid} on or off with true or false.` };
  return { features: { ...input } };
}
