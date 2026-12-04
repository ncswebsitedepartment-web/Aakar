// Extra SEO sections shown at the end of each treatment page
// (cost factors, risks, surgeon box, related-treatment links).
// Medical text is general information – ask Dr. Kiran Nerkar to review it before publishing.
// No prices are stated on purpose: add a price range only if the clinic agrees.

export type RelatedLink = { label: string; to: string };

export type TreatmentSeo = {
  /** Main treatment name, e.g. "Rhinoplasty" */
  name: string;
  /** Other names patients search for, used in the cost heading */
  aka?: string;
  costFactors: string[];
  /** Optional "Risks & safety" list for pages that do not cover risks yet */
  risks?: string[];
  showSurgeon?: boolean;
  related: RelatedLink[];
};

const COMMON_COST = [
  "Surgeon's fee, which depends on how complex the procedure is",
  "Type of anaesthesia (local, sedation or general) and the anaesthetist's fee",
  "Operation theatre, day-care or hospital stay charges",
  "Medicines, dressings and any compression garment needed after surgery",
  "Tests before surgery and follow-up visits",
];

const COMMON_RISKS = [
  "Bleeding, bruising and swelling",
  "Infection",
  "Scarring that differs from what was expected",
  "Asymmetry or contour irregularity",
  "Changes in skin sensation",
  "Risks linked to anaesthesia",
  "Occasionally, the need for a revision procedure",
];

export const treatmentSeo: Record<string, TreatmentSeo> = {
  rhinoplasty: {
    name: "Rhinoplasty",
    aka: "Nose Job / Nose Surgery",
    costFactors: [
      "Whether it is a primary or revision rhinoplasty",
      "Open or closed technique and whether breathing (septum) correction is needed",
      "Whether cartilage grafts are needed",
      ...COMMON_COST,
    ],
    risks: [
      ...COMMON_RISKS.slice(0, 3),
      "Temporary blocked nose or breathing difficulty while swelling settles",
      "Result that differs from the planned shape",
      ...COMMON_RISKS.slice(5),
    ],
    showSurgeon: true,
    related: [
      { label: "Eyelid surgery (blepharoplasty) in Nashik", to: "/eyelid-surgery-blepharoplasty-in-nashik/" },
      { label: "Brow lift surgery in Nashik", to: "/brow-lift-surgery/" },
      { label: "Dimple creation in Nashik", to: "/dimple-creation/" },
      { label: "Buccal fat removal in Nashik", to: "/buccal-fat-pad-reduction-2/" },
    ],
  },
  gynecomastia: {
    name: "Gynecomastia Surgery",
    aka: "Male Breast Reduction",
    costFactors: [
      "Grade of gynecomastia and how much gland and fat must be removed",
      "Liposuction alone or liposuction with gland excision",
      "Whether extra skin needs to be removed",
      ...COMMON_COST,
    ],
    showSurgeon: false,
    related: [
      { label: "Gynecomastia causes and grades (guide)", to: "/gynecomastia-causes-grades-treatment/" },
      { label: "Liposuction in Nashik", to: "/liposuction-surgery-in-nashik/" },
      { label: "Tummy tuck surgery in Nashik", to: "/tummy-tuck-surgery-in-nashik/" },
      { label: "Arm lift surgery in Nashik", to: "/arm-lift-surgery/" },
    ],
  },
  liposuction: {
    name: "Liposuction",
    aka: "Fat Removal Surgery",
    costFactors: [
      "Number of body areas treated and the amount of fat removed",
      "Technique used (for example tumescent or power-assisted liposuction)",
      "Whether it is combined with a tummy tuck or other body contouring",
      ...COMMON_COST,
    ],
    showSurgeon: true,
    related: [
      { label: "Tummy tuck vs liposuction (guide)", to: "/tummy-tuck-vs-liposuction/" },
      { label: "Axillary breast removal in Nashik", to: "/axillary-breast-removal-in-nashik/" },
      { label: "Tummy tuck surgery in Nashik", to: "/tummy-tuck-surgery-in-nashik/" },
      { label: "Body contouring and mommy makeover in Nashik", to: "/mommy-makeover-in-nashik/" },
      { label: "Gynecomastia surgery in Nashik", to: "/gynecomastia-surgery-in-nashik/" },
      { label: "Thigh lift surgery in Nashik", to: "/thigh-lift-surgery-nashik/" },
    ],
  },
  tummytuck: {
    name: "Tummy Tuck Surgery",
    aka: "Abdominoplasty",
    costFactors: [
      "Mini tummy tuck or full tummy tuck",
      "Whether the abdominal muscles need repair",
      "Whether liposuction of the waist or flanks is added",
      ...COMMON_COST,
    ],
    showSurgeon: true,
    related: [
      { label: "Tummy tuck vs liposuction (guide)", to: "/tummy-tuck-vs-liposuction/" },
      { label: "Mommy makeover recovery (guide)", to: "/mommy-makeover-recovery-week-by-week/" },
      { label: "Mommy makeover in Nashik", to: "/mommy-makeover-in-nashik/" },
      { label: "Liposuction in Nashik", to: "/liposuction-surgery-in-nashik/" },
      { label: "Thigh lift surgery in Nashik", to: "/thigh-lift-surgery-nashik/" },
    ],
  },
  breastaugmentation: {
    name: "Breast Augmentation",
    aka: "Breast Implant Surgery",
    costFactors: [
      "Type and brand of breast implant, or fat transfer instead of implants",
      "Placement of the implant and the incision used",
      "Whether a breast lift is combined",
      ...COMMON_COST,
    ],
    showSurgeon: true,
    related: [
      { label: "Breast lift in Nashik", to: "/breast-lift-surgery/" },
      { label: "Breast reduction in Nashik", to: "/breast-reduction-surgery-2/" },
      { label: "Breast reconstruction in Nashik", to: "/breast-reconstruction-in-nashik/" },
    ],
  },
  breastreduction: {
    name: "Breast Reduction Surgery",
    aka: "Reduction Mammoplasty",
    costFactors: [
      "Amount of breast tissue to be removed",
      "Technique and scar pattern chosen",
      "Whether liposuction of the sides of the chest is added",
      ...COMMON_COST,
    ],
    showSurgeon: true,
    related: [
      { label: "Axillary breast removal in Nashik", to: "/axillary-breast-removal-in-nashik/" },
      { label: "Breast lift in Nashik", to: "/breast-lift-surgery/" },
      { label: "Breast augmentation in Nashik", to: "/breast-augmentation-surgery/" },
      { label: "Male breast reduction (gynecomastia surgery) in Nashik", to: "/gynecomastia-surgery-in-nashik/" },
    ],
  },
  breastlift: {
    name: "Breast Lift Surgery",
    aka: "Mastopexy",
    costFactors: [
      "Degree of sagging and the lift technique needed",
      "Whether implants are added at the same time",
      ...COMMON_COST,
    ],
    showSurgeon: true,
    related: [
      { label: "Mommy makeover recovery (guide)", to: "/mommy-makeover-recovery-week-by-week/" },
      { label: "Breast augmentation in Nashik", to: "/breast-augmentation-surgery/" },
      { label: "Breast reduction in Nashik", to: "/breast-reduction-surgery-2/" },
      { label: "Mommy makeover in Nashik", to: "/mommy-makeover-in-nashik/" },
    ],
  },
  dimple: {
    name: "Dimple Creation",
    aka: "Dimpleplasty",
    costFactors: ["One or both cheeks", ...COMMON_COST.slice(1)],
    risks: [
      "Swelling and bruising for a few days",
      "Infection",
      "Dimple that is shallower, deeper or more visible at rest than planned",
      "Asymmetry between the two sides",
      "The dimple may fade over time",
    ],
    showSurgeon: true,
    related: [
      { label: "Buccal fat removal in Nashik", to: "/buccal-fat-pad-reduction-2/" },
      { label: "Rhinoplasty in Nashik", to: "/rhinoplasty-surgery-in-nashik/" },
      { label: "Brow lift surgery in Nashik", to: "/brow-lift-surgery/" },
    ],
  },
  buccal: {
    name: "Buccal Fat Removal",
    aka: "Buccal Fat Pad Reduction",
    costFactors: ["Whether it is combined with other facial procedures", ...COMMON_COST.slice(1)],
    risks: [
      "Swelling inside the cheeks for some days",
      "Infection",
      "Asymmetry between the two sides",
      "Too hollow a look later in life if too much fat is removed",
      "Rarely, injury to the cheek's salivary duct or facial nerve branches",
    ],
    showSurgeon: true,
    related: [
      { label: "Dimple creation in Nashik", to: "/dimple-creation/" },
      { label: "Rhinoplasty in Nashik", to: "/rhinoplasty-surgery-in-nashik/" },
      { label: "Brow lift surgery in Nashik", to: "/brow-lift-surgery/" },
    ],
  },
  browlift: {
    name: "Brow Lift Surgery",
    aka: "Forehead Lift",
    costFactors: ["Technique (endoscopic, hairline or temporal lift)", ...COMMON_COST],
    risks: [
      ...COMMON_RISKS.slice(0, 3),
      "Temporary numbness or itching of the scalp",
      "Asymmetry of the brows",
      "Rarely, weakness of the forehead muscles",
      ...COMMON_RISKS.slice(5),
    ],
    showSurgeon: true,
    related: [
      { label: "Eyelid surgery (blepharoplasty) in Nashik", to: "/eyelid-surgery-blepharoplasty-in-nashik/" },
      { label: "Droopy eyelids guide", to: "/droopy-eyelids-blepharoplasty-guide/" },
      { label: "Rhinoplasty in Nashik", to: "/rhinoplasty-surgery-in-nashik/" },
      { label: "Buccal fat removal in Nashik", to: "/buccal-fat-pad-reduction-2/" },
      { label: "Dimple creation in Nashik", to: "/dimple-creation/" },
    ],
  },
  armlift: {
    name: "Arm Lift Surgery",
    aka: "Brachioplasty",
    costFactors: ["Amount of loose skin and length of the scar", "Whether liposuction of the arms is added", ...COMMON_COST],
    risks: COMMON_RISKS,
    showSurgeon: true,
    related: [
      { label: "Axillary breast removal in Nashik", to: "/axillary-breast-removal-in-nashik/" },
      { label: "Thigh lift surgery in Nashik", to: "/thigh-lift-surgery-nashik/" },
      { label: "Liposuction in Nashik", to: "/liposuction-surgery-in-nashik/" },
      { label: "Tummy tuck surgery in Nashik", to: "/tummy-tuck-surgery-in-nashik/" },
    ],
  },
  thighlift: {
    name: "Thigh Lift Surgery",
    aka: "Thighplasty",
    costFactors: ["Inner or outer thigh lift and the amount of skin removed", "Whether liposuction is added", ...COMMON_COST],
    showSurgeon: true,
    related: [
      { label: "Buttock lift surgery in Nashik", to: "/buttock-lift-surgery/" },
      { label: "Arm lift surgery in Nashik", to: "/arm-lift-surgery/" },
      { label: "Liposuction in Nashik", to: "/liposuction-surgery-in-nashik/" },
    ],
  },
  buttocklift: {
    name: "Buttock Lift Surgery",
    costFactors: ["Lift with skin removal, fat transfer or implants", "Amount of loose skin after weight loss", ...COMMON_COST],
    showSurgeon: true,
    related: [
      { label: "Thigh lift surgery in Nashik", to: "/thigh-lift-surgery-nashik/" },
      { label: "Liposuction in Nashik", to: "/liposuction-surgery-in-nashik/" },
      { label: "Tummy tuck surgery in Nashik", to: "/tummy-tuck-surgery-in-nashik/" },
    ],
  },
  varicose: {
    name: "Varicose Veins Treatment",
    costFactors: [
      "Number of veins and one leg or both legs",
      "Treatment method recommended after the venous Doppler scan",
      "Doppler scan and other tests",
      ...COMMON_COST.slice(1),
    ],
    showSurgeon: true,
    related: [
      { label: "Book a plastic surgeon consultation in Nashik", to: "/contact/" },
      { label: "Liposuction in Nashik", to: "/liposuction-surgery-in-nashik/" },
    ],
  },
};
