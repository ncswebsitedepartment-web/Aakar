import React from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Calendar,
  Phone,
  Sparkles,
  ShieldCheck,
  CheckCircle2,
  Activity,
  Scissors,
  Heart,
  UserRound,
  CircleDollarSign,
  MessageCircle,
  type LucideIcon,
} from "lucide-react";
import HERO_IMAGE from "../assets/mommy-Makeover.jpeg";
import SEO from "./SEO";

/* =============================================================
   CONSTANTS
============================================================= */

const PHONE_HREF = "tel:+919890844400";
const WHATSAPP_HREF = "https://wa.me/919890844400";
const PAGE_URL = "https://aakaraesthetics.com/mommy-makeover-in-nashik/";

// TODO: replace with your real hero image path
// const HERO_IMAGE = "/static/images/dr-img.png";

type Props = {
  onOpenAppointment: () => void;
};

/* =============================================================
   CONTENT
============================================================= */

const heroStats: { icon: LucideIcon; title: string; subtitle: string }[] = [
  { icon: Scissors, title: "Tummy", subtitle: "& Breasts" },
  { icon: ShieldCheck, title: "Safety", subtitle: "First Planning" },
  { icon: Activity, title: "0% EMI", subtitle: "Up to ₹1.5 lakh" },
];

const quickFacts: { icon: LucideIcon; title: string; text: string }[] = [
  {
    icon: Activity,
    title: "When",
    text: "At least 6 months after delivery (ideally 9–12) and 3 months after you stop breastfeeding",
  },
  {
    icon: Activity,
    title: "Includes",
    text: "Tummy tuck, liposuction and breast lift, augmentation or reduction – chosen for you",
  },
  {
    icon: Heart,
    title: "Stages",
    text: "One operation or two, depending on what is safest",
  },
  {
    icon: UserRound,
    title: "Lifting",
    text: "Nothing heavier than about 3 kg (including your child) for about 6 weeks",
  },
  {
    icon: ShieldCheck,
    title: "Exercise",
    text: "Heavy and core exercise usually after about 12 weeks",
  },
];

const treatmentOptions = [
  {
    concern: "Loose tummy skin, overhang, stretch marks below the navel",
    procedure: (
      <>
        <Link to="/tummy-tuck-surgery-in-nashik/">Tummy tuck in Nashik</Link>{" "}
        (abdominoplasty)
      </>
    ),
  },
  {
    concern: "Tummy that bulges even after weight loss",
    procedure: (
      <Link to="/tummy-tuck-surgery-in-nashik/">
        Diastasis recti repair during the tummy tuck
      </Link>
    ),
  },
  {
    concern: "Stubborn fat on waist, flanks, back or thighs",
    procedure: (
      <Link to="/liposuction-surgery-in-nashik/">Liposuction in Nashik</Link>
    ),
  },
  {
    concern: "Sagging breasts",
    procedure: (
      <Link to="/breast-lift-surgery-in-nashik/">
        Breast lift after pregnancy
      </Link>
    ),
  },
  {
    concern: "Loss of breast volume",
    procedure: (
      <>
        <Link to="/breast-augmentation-in-nashik/">Breast augmentation</Link>{" "}
        or lift with implants
      </>
    ),
  },
  {
    concern: "Heavy breasts causing back or neck pain",
    procedure: (
      <Link to="/breast-reduction-surgery-in-nashik/">Breast reduction</Link>
    ),
  },
  {
    concern: "Puckered or tethered C-section scar",
    procedure: (
      <>
        <Link to="/scar-revision-in-nashik/">Scar revision</Link>, usually
        included in the tummy tuck
      </>
    ),
  },
];

const timingPoints = [
  "You have finished having children – another pregnancy can undo the results",
  "At least 6 months after delivery, ideally 9–12 months",
  "At least 3 months after you stop breastfeeding, so breast size and shape have settled",
  "Your weight has been stable and near your goal for a few months",
  "You have help at home with young children for the first weeks",
];

const procedureSteps = [
  {
    number: "01",
    title: "First few days",
    text: "Help needed with getting up, bathing, dressing and childcare. Short walks several times a day.",
  },
  {
    number: "02",
    title: "Week 1–2",
    text: "Drains, if used, removed. Wear the compression garment and support bra. Walk slightly bent at first.",
  },
  {
    number: "03",
    title: "Week 2–3",
    text: "Most women return to desk work and light housework.",
  },
  {
    number: "04",
    title: "Up to week 6",
    text: "Lift nothing heavier than about 3 kg – including your child. Drive only when you can brake safely.",
  },
  {
    number: "05",
    title: "Week 12 onwards",
    text: "Gym, heavy lifting and core exercise usually restart.",
  },
  {
    number: "06",
    title: "Month 6–12",
    text: "The low tummy tuck scar fades and flattens.",
  },
];

const risks = [
  "Blood clots in the legs or lungs – higher with longer, combined operations",
  "Slow wound healing or wound opening, especially in smokers",
  "Changes in skin or nipple feeling",
  "Bleeding, fluid collection (seroma) and infection",
  "Visible scars – the tummy tuck scar can extend hip to hip below the bikini line",
  "Unevenness or the need for a touch-up",
  "Risks related to anaesthesia",
];

const costFactors = [
  "Which procedures you need, and one or two stages",
  "Mini or full tummy tuck, and whether muscle repair is needed",
  "Number of liposuction areas",
  "Breast lift, reduction or implant type (if applicable)",
  "Anaesthesia, hospital stay, garments and follow-up visits",
];

const faqs = [
  {
    question: "How long after delivery can I have a mommy makeover?",
    answer:
      "Usually at least 6 months after delivery, ideally 9–12 months, and 3 months after you stop breastfeeding.",
  },
  {
    question: "Can all procedures be done in one surgery?",
    answer:
      "Sometimes. If the combined operation would be long, your surgeon may advise two stages a few months apart.",
  },
  {
    question: "Can I have a mommy makeover after a C-section?",
    answer:
      "Yes. The tummy tuck cut is placed low, and the old C-section scar is often removed or improved at the same time.",
  },
  {
    question: "What is the mommy makeover cost in Nashik?",
    answer:
      "It depends on the procedures combined. You get an exact cost after consultation. 0% EMI up to ₹1.5 lakh through Bajaj Finance is available for all surgeries (subject to approval).",
  },
  {
    question: "Will my results last?",
    answer:
      "Yes, if your weight stays stable. A future pregnancy can stretch the muscles and skin again.",
  },
  {
    question: "How long before I can lift my child?",
    answer:
      "About 6 weeks after a tummy tuck. Avoid lifting anything over about 3 kg until then.",
  },
];

const relatedTreatments = [
  { title: "Mommy makeover recovery (guide)", to: "/mommy-makeover-in-nashik/" },
  { title: "Tummy tuck surgery in Nashik", to: "/tummy-tuck-surgery-in-nashik/" },
  { title: "Liposuction in Nashik", to: "/liposuction-surgery-in-nashik/" },
  { title: "Breast lift in Nashik", to: "/breast-lift-surgery/" },
  { title: "Breast augmentation in Nashik", to: "/breast-augmentation-surgery/" },
  { title: "Scar revision in Nashik", to: "/scar-revision-in-nashik/" },
];

const schema = {
  "@context": "https://schema.org",
  "@type": "MedicalProcedure",
  name: "Mommy Makeover in Nashik",
  procedureType: "Surgical",
  bodyLocation: "Abdomen, waist, breasts",
  description:
    "A mommy makeover is a combination of body contouring procedures, such as tummy tuck, liposuction and breast surgery, planned together after pregnancy.",
  url: PAGE_URL,
  provider: {
    "@type": "MedicalClinic",
    name: "Aakar Aesthetics",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Nashik",
      addressRegion: "Maharashtra",
      addressCountry: "IN",
    },
  },
};

/* =============================================================
   SMALL SHARED COMPONENTS
============================================================= */

type SectionProps = {
  bg?: string;
  width?: string;
  className?: string;
  children: React.ReactNode;
};

const Section: React.FC<SectionProps> = ({
  bg = "bg-white",
  width = "max-w-5xl",
  className = "",
  children,
}) => (
  <section className={`${bg} py-14 sm:py-16 lg:py-20 ${className}`}>
    <div className={`${width} mx-auto px-4 sm:px-6 lg:px-8`}>{children}</div>
  </section>
);

type HeadingProps = {
  eyebrow: string;
  title: string;
  intro?: string;
  dark?: boolean;
  className?: string;
};

const SectionHeading: React.FC<HeadingProps> = ({
  eyebrow,
  title,
  intro,
  dark = false,
  className = "mb-9",
}) => (
  <div className={`text-center max-w-3xl mx-auto ${className}`}>
    <p
      className={`text-xs uppercase tracking-[0.25em] font-semibold ${
        dark ? "text-[#D4AF37]" : "text-[#456D30]"
      }`}
    >
      {eyebrow}
    </p>

    <h2
      className={`font-serif text-2xl sm:text-3xl lg:text-4xl font-bold mt-3 ${
        dark ? "text-white" : "text-[#1F2925]"
      }`}
    >
      {title}
    </h2>

    <div className="w-12 h-0.5 bg-[#D4AF37] mx-auto mt-5" />

    {intro && (
      <p
        className={`text-sm leading-7 mt-5 ${
          dark ? "text-white/70" : "text-gray-600"
        }`}
      >
        {intro}
      </p>
    )}
  </div>
);

const CheckItem: React.FC<{ text: string }> = ({ text }) => (
  <div className="flex items-start gap-3">
    <CheckCircle2 className="w-4 h-4 text-[#456D30] shrink-0 mt-1" />
    <p className="text-sm leading-6 text-gray-600">{text}</p>
  </div>
);

/* =============================================================
   DIASTASIS DIAGRAM
============================================================= */

const MUSCLE_PATH_FILL = "#D98B82";
const BODY_FILL = "#F4D3B0";
const BODY_STROKE = "#D7A77E";
const BODY_PATH =
  "M25 66 C25 36 65 28 110 28 C155 28 195 36 195 66 C195 91 157 104 110 104 C63 104 25 91 25 66Z";

type DiagramPanelProps = {
  label: string;
  ariaLabel: string;
  points: string[];
  children: React.ReactNode;
};

const DiagramPanel: React.FC<DiagramPanelProps> = ({
  label,
  ariaLabel,
  points,
  children,
}) => (
  <div className="rounded-xl border border-[#E8E3D8] bg-white p-3">
    <p className="text-center text-sm font-semibold text-[#26352D]">{label}</p>

    <svg
      viewBox="0 0 220 125"
      className="w-full mt-2"
      role="img"
      aria-label={ariaLabel}
    >
      <path
        d={BODY_PATH}
        fill={BODY_FILL}
        stroke={BODY_STROKE}
        strokeWidth="2"
      />
      {children}
    </svg>

    <ul className="space-y-1.5 text-xs leading-5 text-gray-600 mt-2">
      {points.map((point) => (
        <li key={point}>• {point}</li>
      ))}
    </ul>
  </div>
);

const DiastasisDiagram: React.FC = () => (
  <div className="rounded-2xl border border-[#E8E3D8] bg-[#F8F7F2] p-4 sm:p-5">
    <h3 className="font-serif text-lg font-bold text-[#26352D]">
      Diastasis Recti Repair
    </h3>

    <p className="text-xs text-gray-500 mt-1">
      Cross-section of the tummy – why exercise alone may not flatten the tummy
    </p>

    <div className="grid sm:grid-cols-2 gap-3 mt-4">
      {/* BEFORE */}
      <DiagramPanel
        label="After pregnancy"
        ariaLabel="Illustration showing separated abdominal muscles after pregnancy"
        points={[
          "Tummy muscles pulled apart",
          "Midline weakness may remain",
          "Bulging can occur despite exercise",
        ]}
      >
        <path
          d="M40 64 C40 43 72 40 98 43 L98 82 C72 87 40 82 40 64Z"
          fill={MUSCLE_PATH_FILL}
        />
        <path
          d="M122 43 C148 40 180 43 180 64 C180 82 148 87 122 82Z"
          fill={MUSCLE_PATH_FILL}
        />
        <path
          d="M110 40 L110 88"
          stroke="#9D6B60"
          strokeWidth="2"
          strokeDasharray="4 4"
        />
        <path
          d="M98 20 L122 20 M98 16 L98 24 M122 16 L122 24"
          stroke="#526C46"
          strokeWidth="1.5"
        />
        <text x="110" y="13" textAnchor="middle" fontSize="10" fill="#526C46">
          Gap
        </text>
        <text x="110" y="117" textAnchor="middle" fontSize="10" fill="#6B6258">
          Separated muscles
        </text>
      </DiagramPanel>

      {/* AFTER */}
      <DiagramPanel
        label="After muscle repair"
        ariaLabel="Illustration showing abdominal muscles brought together during repair"
        points={[
          "Muscles stitched together",
          "Midline support restored",
          "Flatter tummy contour may improve",
        ]}
      >
        <path
          d="M40 64 C40 43 72 40 105 43 L105 82 C72 87 40 82 40 64Z"
          fill={MUSCLE_PATH_FILL}
        />
        <path
          d="M115 43 C148 40 180 43 180 64 C180 82 148 87 115 82Z"
          fill={MUSCLE_PATH_FILL}
        />
        <path
          d="M105 43 L105 82 M115 43 L115 82"
          stroke="#7F4C42"
          strokeWidth="2"
        />
        <path
          d="M105 58 L115 58 M105 68 L115 68"
          stroke="#526C46"
          strokeWidth="2"
        />
        <text x="110" y="117" textAnchor="middle" fontSize="10" fill="#6B6258">
          Muscles brought together
        </text>
      </DiagramPanel>
    </div>
  </div>
);

/* =============================================================
   PAGE
============================================================= */

const Mommymakeover: React.FC<Props> = ({ onOpenAppointment }) => {
  return (
    <>
      <SEO page="mommymakeover" />

      <main className="min-h-screen bg-[#F9F8F3] text-[#1F2925]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />

        {/* ================= HERO ================= */}
        <section className="relative overflow-hidden bg-gradient-to-b from-[#161d1f] via-[#222e31] to-[#161d1f]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-14 lg:pt-5 lg:pb-20">
            {/* Breadcrumb */}
            <nav
              aria-label="Breadcrumb"
              className="flex items-center gap-2 text-xs text-gray-400 mb-1"
            >
              <Link to="/" className="hover:text-[#8DBF5F] transition-colors">
                Home
              </Link>
              <span aria-hidden="true">/</span>
              <span>Treatments</span>
              <span aria-hidden="true">/</span>
              <span className="text-[#D4AF37] font-medium" aria-current="page">
                Mommy Makeover
              </span>
            </nav>

            <div className="grid lg:grid-cols-[1.05fr_0.95fr] gap-10 lg:gap-16 items-center">
              {/* Hero content */}
              <div>
                <div className="inline-flex items-center gap-2 bg-white border border-[#456D30]/15 rounded-full px-4 py-1 text-xs font-semibold text-[#456D30] shadow-sm mb-5">
                  <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
                  Body Contouring
                </div>

                <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.05] text-white">
                  Mommy Makeover
                  <span className="block text-[#8DBF5F] mt-2">in Nashik</span>
                </h1>

                <p className="mt-5 text-xl font-serif italic text-[#D4AF37]">
                Restoring your body after pregnancy
                </p>

                {/* Stats */}
                <div className="grid grid-cols-3 gap-3 mt-8 max-w-xl">
                  {heroStats.map(({ icon: Icon, title, subtitle }) => (
                    <div
                      key={title}
                      className="bg-white border border-[#456D30]/10 rounded-xl p-4 shadow-sm"
                    >
                      <Icon className="w-5 h-5 text-[#456D30] mb-2" />
                      <p className="text-sm font-bold text-gray-900">{title}</p>
                      <p className="text-xs text-gray-500 mt-1">{subtitle}</p>
                    </div>
                  ))}
                </div>

                {/* Buttons */}
                <div className="flex flex-col sm:flex-row gap-3 mt-8">
                  <button
                    type="button"
                    onClick={onOpenAppointment}
                    className="inline-flex items-center justify-center gap-2 bg-[#456D30] hover:bg-[#36671c] text-white px-6 py-3 rounded-full text-sm font-semibold shadow-md transition-all"
                  >
                    <Calendar className="w-4 h-4 text-[#D4AF37]" />
                    Book Consultation
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  <a
                    href={PHONE_HREF}
                    className="inline-flex items-center justify-center gap-2 bg-white border border-[#456D30]/20 text-[#456D30] px-6 py-3 rounded-full text-sm font-semibold hover:bg-[#456D30]/5 transition-all"
                  >
                    <Phone className="w-4 h-4" />
                    Talk to Us
                  </a>
                </div>
              </div>

              {/* Hero image */}
              {/* Hero image */}
<div className="relative">
  <div className="absolute -inset-4 bg-[#D4AF37]/10 rounded-[2rem] blur-2xl" />

  <div className="relative bg-white rounded-[1.5rem] p-3 border border-[#456D30]/15 shadow-xl">
    <div className="relative w-full h-[300px] sm:h-[400px] lg:h-[500px] overflow-hidden rounded-[1.1rem] bg-gray-100">
      <img
        src={HERO_IMAGE}
        alt="Mommy makeover in Nashik at Aakar Aesthetics"
        className="w-full h-full object-contain object-center"
      />
    </div>

    <div className="absolute left-7 bottom-7 right-7 bg-[#1F2925]/95 backdrop-blur-md rounded-xl p-4 text-white">
      <p className="text-xs uppercase tracking-[0.2em] text-[#D4AF37] font-semibold">
        Aakar Aesthetics
      </p>
      <p className="text-sm font-semibold mt-1">
        Personalised Mommy Makeover
      </p>
      <p className="text-xs text-white/70 mt-1">
        Nashik, Maharashtra
      </p>
    </div>
  </div>
</div>
            </div>
          </div>
        </section>

        {/* ================= INTRODUCTION ================= */}
        <Section width="max-w-4xl">
          <SectionHeading
            eyebrow="Understanding Mommy Makeover"
            title="What Is a Mommy Makeover?"
            className=""
          />

          <div className="text-center text-sm leading-7 text-gray-600 mt-6">
            <p>
              Pregnancy and breastfeeding change a woman's body. The tummy
              muscles can separate, the skin may stay loose, stubborn fat may
              not shift with diet and exercise, and the breasts may lose volume
              or sag. For many women this is a skin and muscle problem – not a
              weight problem.
            </p>

            <p className="mt-4">
              A mommy makeover in Nashik is a set of body contouring after
              pregnancy procedures, planned together – usually a tummy tuck with
              muscle repair, liposuction and breast surgery. Dr. Kiran Nerkar
              plans every mommy makeover around your body, your goals and what
              can be done safely in one or two stages.
            </p>
          </div>
        </Section>

        {/* ================= QUICK FACTS ================= */}
        <Section bg="bg-[#F9F8F3]" width="max-w-6xl">
          <SectionHeading
            eyebrow="Quick Facts"
            title="Mommy Makeover at a Glance"
            className="mb-8"
          />

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {quickFacts.map(({ icon: Icon, title, text }) => (
              <div
                key={title}
                className="group bg-white border border-[#456D30]/10 rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:border-[#456D30]/30"
              >
                <div className="w-12 h-12 rounded-xl bg-[#456D30]/10 flex items-center justify-center group-hover:bg-[#456D30] transition-colors">
                  <Icon className="w-6 h-6 text-[#456D30] group-hover:text-white transition-colors" />
                </div>

                <h3 className="font-serif text-xl font-bold text-[#1F2925] mt-5">
                  {title}
                </h3>

                <p className="text-sm leading-7 text-gray-600 mt-3">{text}</p>
              </div>
            ))}
          </div>
        </Section>

        {/* ================= TREATMENT OPTIONS ================= */}
        <Section>
          <SectionHeading
            eyebrow="Treatment Options"
            title="What Can a Mommy Makeover Include?"
            className="mb-10"
          />

          <div className="overflow-hidden rounded-xl border border-[#456D30]/20 shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[600px] border-collapse text-left">
                <thead>
                  <tr className="bg-[#1F2925] text-white">
                    <th scope="col" className="w-1/2 px-5 py-4 text-sm font-semibold">
                      Concerns after pregnancy
                    </th>
                    <th scope="col" className="w-1/2 px-5 py-4 text-sm font-semibold">
                      Procedure
                    </th>
                  </tr>
                </thead>

                <tbody>
                  {treatmentOptions.map((item, index) => (
                    <tr
                      key={item.concern}
                      className={`border-t border-[#E7E5DC] ${
                        index % 2 === 0 ? "bg-white" : "bg-[#F8F7F2]"
                      }`}
                    >
                      <td className="px-5 py-3.5 text-sm leading-6 text-[#26312C]">
                        {item.concern}
                      </td>
                      <td className="px-5 py-3.5 text-sm leading-6 text-[#26312C]">
                        <div className="treatment-options-link">
                          {item.procedure}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Treatment areas infographic */}
          <figure className="max-w-3xl mx-auto mt-10">
            <div className="rounded-2xl border border-[#E9E5DC] bg-[#F8F6F1] p-4 sm:p-6">
              <div className="text-center mb-5">
                <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#26312C]">
                  Mommy Makeover: Treatment Areas
                </h3>
                <div className="w-12 h-0.5 bg-[#D4AF37] mx-auto mt-4" />
              </div>

              <div className="overflow-hidden rounded-xl border border-[#E9E5DC] bg-white">
                <img
                  src="/static/images/mommy-makeover-treatment-areas.png"
                  alt="Mommy makeover treatment areas showing breast procedures, liposuction of the waist and flanks, and tummy tuck"
                  className="w-full h-auto object-contain"
                  loading="lazy"
                />
              </div>
            </div>

            <figcaption className="text-xs text-center leading-5 text-gray-500 mt-3">
              Procedures are chosen for each woman – not every mother needs
              every procedure.
            </figcaption>
          </figure>
        </Section>

        {/* ================= DIASTASIS RECTI ================= */}
        <Section bg="bg-[#F8F7F2]" width="max-w-6xl">
          <SectionHeading
            eyebrow="Mommy Makeover"
            title="Diastasis Recti Repair: Why Exercise Alone May Not Flatten the Tummy"
            className="mb-10 max-w-4xl"
          />

          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            <div className="text-sm leading-7 text-gray-600">
              <p>
                During pregnancy, the two vertical tummy muscles and the band
                between them stretch apart. Research shows this band can roughly
                double in width after pregnancy – from about 1.1 cm to about 2.3
                cm on average – and the muscles themselves become wider.
              </p>

              <p className="mt-5">
                When the muscles stay apart, the tummy bulges and the core feels
                weak, even at a healthy weight. During a tummy tuck after
                pregnancy, the surgeon stitches the muscles back together
                (diastasis recti repair, or plication) for a flatter, firmer
                shape.
              </p>
            </div>

            <div>
              <DiastasisDiagram />
              <p className="text-xs text-center text-gray-500 mt-3">
                Separated tummy muscles (left) are stitched together during a
                tummy tuck (right).
              </p>
            </div>
          </div>
        </Section>

        {/* ================= RIGHT TIME ================= */}
        <Section>
          <SectionHeading eyebrow="Is It Right for You?" title="When Is the Right Time?" />

          <div className="rounded-xl border border-[#456D30]/15 bg-[#F8F7F2] p-5 sm:p-7">
            <div className="grid sm:grid-cols-2 gap-x-8 gap-y-5">
              {timingPoints.map((point) => (
                <CheckItem key={point} text={point} />
              ))}
            </div>
          </div>
        </Section>

        {/* ================= SAFETY ================= */}
        <Section bg="bg-[#F8F7F2]" width="max-w-4xl">
          <SectionHeading
            eyebrow="Mommy Makeover"
            title="One Operation or Two? Safety First"
          />

          <div className="text-sm leading-7 text-gray-600">
            <p>
              Combining procedures means one anaesthetic and one recovery. But
              longer, combined operations can raise the risk of complications,
              especially blood clots – studies show the risk after tummy tuck
              with liposuction is higher than after either alone.
            </p>

            <p className="mt-5">
              For some patients, the safest option may be to stage procedures
              and allow time for healing between surgeries. Your surgeon will
              assess your health, treatment goals, and the extent of surgery
              before recommending a plan.
            </p>
          </div>
        </Section>

        {/* ================= HOW IT WORKS ================= */}
        <Section bg="bg-[#1F2925]" width="max-w-6xl" className="text-white">
          <SectionHeading
            dark
            eyebrow="Your Treatment Journey"
            title="How a Mommy Makeover Works"
            intro="Every procedure is planned according to the treatment areas, skin quality, muscle condition and your individual body-contouring goals."
            className="mb-12 max-w-2xl"
          />

          <ol className="max-w-3xl mx-auto">
            {procedureSteps.map((step, index) => (
              <li
                key={step.number}
                className="relative flex gap-5 pb-9 last:pb-0 md:gap-8"
              >
                {index !== procedureSteps.length - 1 && (
                  <div className="absolute left-5 top-10 bottom-0 w-px -translate-x-1/2 bg-white/15" />
                )}

                <div className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#D4AF37]/50 bg-[#1F2925]">
                  <span className="text-xs font-bold text-[#D4AF37]">
                    {step.number}
                  </span>
                </div>

                <div className="min-w-0 flex-1 pb-2">
                  <h3 className="font-serif text-lg font-bold text-white sm:text-xl">
                    {step.title}
                  </h3>
                  <p className="mt-2 max-w-2xl text-sm leading-6 text-white/70">
                    {step.text}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </Section>

        {/* ================= RISKS ================= */}
        <Section>
          <SectionHeading eyebrow="Safety First" title="Risks of a Mommy Makeover" className="mb-7" />

          <div className="rounded-xl border border-[#456D30]/15 bg-[#F8F7F2] p-5">
            <div className="grid sm:grid-cols-2 gap-x-6 gap-y-4">
              {risks.map((risk) => (
                <CheckItem key={risk} text={risk} />
              ))}
            </div>
          </div>

        
        </Section>

        {/* ================= COST ================= */}
        <Section bg="bg-[#F8F7F2]" width="max-w-4xl">
          <SectionHeading
            eyebrow="Cost Guide"
            title="Mommy Makeover Cost in Nashik"
            className="mb-8"
          />

          <div className="grid md:grid-cols-2 gap-5 items-start">
            {/* Cost factors */}
            <div className="bg-white rounded-xl border border-[#456D30]/15 p-5 shadow-sm">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-9 h-9 rounded-lg bg-[#456D30]/10 flex items-center justify-center">
                  <CircleDollarSign className="w-5 h-5 text-[#456D30]" />
                </div>

                <div>
                  <h3 className="font-serif text-base font-bold text-[#26352D]">
                  What affects the cost
                  </h3>
                  {/* <p className="text-xs text-gray-500 mt-0.5">
                    Personalised treatment estimate
                  </p> */}
                </div>
              </div>

              <p className="text-sm leading-6 text-gray-600">
              The mommy makeover cost in Nashik depends on which procedures are combined. You get the exact cost after consultation. It usually depends on:
              </p>

              <div className="space-y-3 mt-4">
                {costFactors.map((factor) => (
                  <CheckItem key={factor} text={factor} />
                ))}
              </div>
            </div>

            {/* EMI and insurance */}
            <div className="space-y-4">
              <div className="rounded-xl border border-[#D4AF37]/50 bg-[#FFF9E9] p-4">
                <div className="flex items-start gap-3">
                  <CircleDollarSign className="w-5 h-5 text-[#A47B18] shrink-0 mt-0.5" />
                  <div>
                    <h3 className="text-sm font-bold text-[#725617]">
                      Easy EMI: 0% Interest with Bajaj Finance
                    </h3>
                    <p className="text-xs leading-5 text-gray-600 mt-2">
                    EMI of up to ₹1.5 lakh at 0% interest through Bajaj Finance is available for all surgeries at Aakar Aesthetics. Ask our team at your consultation.
                    </p>
                  </div>
                </div>
              </div>

              <div className="rounded-xl border border-[#456D30]/15 bg-white p-4">
                <div className="flex items-start gap-3">
                  <ShieldCheck className="w-5 h-5 text-[#456D30] shrink-0 mt-0.5" />
                  <div>
                    <h3 className="text-sm font-bold text-[#26352D]">
                      Insurance
                    </h3>
                    <p className="text-xs leading-5 text-gray-600 mt-2">
                    a mommy makeover is cosmetic and is usually not covered by health insurance.
                    </p>
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={onOpenAppointment}
                className="inline-flex items-center justify-center gap-2 bg-[#456D30] hover:bg-[#365725] text-white px-5 py-3 rounded-full text-xs font-semibold transition-all"
              >
                Get a Personal Cost Estimate
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </Section>

        {/* ================= WHY AAKAR ================= */}
        <Section>
          <div className="grid md:grid-cols-[1.5fr_0.8fr] gap-8  items-center">
            <div>
              <p className="text-xs uppercase tracking-[0.25em] font-semibold text-[#456D30]">
                Know Your Surgeon
              </p>

              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#1F2925] mt-3 leading-tight">
                Why Choose Aakar Aesthetics for a Mommy Makeover?
              </h2>

              <div className="w-12 h-0.5 bg-[#D4AF37] mt-5" />

              <p className="text-sm leading-7 text-gray-600 mt-5">
              For the best mommy makeover in Nashik, choose a plastic surgeon who puts safety before speed and tailors the plan to you. Dr. Kiran Nerkar – MBBS, DNB (Plastic Surgery), MNAMS – performs tummy tuck, liposuction and breast surgery. Read about Dr. Kiran Nerkar.
              </p>

              <p className="text-sm leading-7 text-gray-600 mt-3">
              Mothers searching for mommy makeover near me visit our Mumbai Naka clinic from Nashik
             Road,Gangapur Road, Indira Nagar, CIDCO and Sinnar, and from Ahilyanagar and Dhule.
              </p>

              <Link
                to="/about/"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#456D30] mt-5 hover:gap-3 transition-all"
              >
                About Dr. Kiran Nerkar
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="max-w-xs mx-auto w-full">
              <div className="relative overflow-hidden rounded-xl border border-[#D4AF37]/50 shadow-md">
                <img
                  src="/static/images/dr-kiran-nerkar.webp"
                  alt="Dr. Kiran Nerkar at Aakar Aesthetics, Nashik"
                  className="w-full h-[300px] sm:h-[340px] object-cover object-top"
                  loading="lazy"
                />

                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#1F2925] via-[#1F2925]/70 to-transparent p-4 pt-12 text-white">
                  <h3 className="font-serif text-base font-bold">
                    Dr. Kiran Nerkar
                  </h3>
                  <p className="text-xs leading-4 text-white/80 mt-1">
                    MBBS, DNB (Plastic Surgery), MNAMS
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Section>

        {/* ================= FAQ ================= */}
        <Section bg="bg-white" width="max-w-4xl" className="!pt-0">
          <SectionHeading
            eyebrow="Questions & Answers"
            title="Frequently Asked Questions"
            className="mb-8"
          />

          <div className="space-y-3">
            {faqs.map((faq) => (
              <details
                key={faq.question}
                className="group rounded-xl border border-[#456D30]/15 bg-[#F8F7F2] p-4"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-semibold text-[#26352D]">
                  {faq.question}
                  <span
                    aria-hidden="true"
                    className="text-[#456D30] text-xl leading-none transition-transform group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>

                <p className="text-sm leading-6 text-gray-600 mt-3">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </Section>

        {/* ================= RELATED TREATMENTS ================= */}
        <section className="bg-[#F8F7F2] py-10 sm:py-12">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <p className="text-xs uppercase tracking-[0.25em] font-semibold text-[#456D30]">
                Explore More
              </p>

              <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#1F2925] mt-2">
                Related Treatments
              </h2>

              <div className="w-10 h-0.5 bg-[#D4AF37] mx-auto mt-3" />
            </div>

            <div className="flex flex-wrap justify-center gap-2 mt-6 max-w-4xl mx-auto">
              {relatedTreatments.map((treatment) => (
                <Link
                  key={treatment.to}
                  to={treatment.to}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#456D30]/20 bg-white px-4 py-2 text-xs sm:text-sm font-medium text-[#26352D] shadow-sm transition-all duration-300 hover:border-[#D4AF37] hover:bg-[#456D30] hover:text-white hover:-translate-y-0.5"
                >
                  {treatment.title}
                  <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* ================= FINAL CTA ================= */}
        <section
          id="consultation"
          className="relative overflow-hidden bg-[#1F2925] py-14 sm:py-16 lg:py-20"
        >
          <div className="absolute -top-24 -right-20 w-72 h-72 rounded-full bg-[#456D30]/20 blur-3xl pointer-events-none" />
          <div className="absolute -bottom-24 -left-20 w-72 h-72 rounded-full bg-[#D4AF37]/10 blur-3xl pointer-events-none" />

          <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <div className="inline-flex items-center justify-center w-11 h-11 rounded-full border border-[#D4AF37]/40 bg-[#D4AF37]/10 mb-5">
              <Sparkles className="w-5 h-5 text-[#D4AF37]" />
            </div>

            <p className="text-xs uppercase tracking-[0.3em] font-semibold text-[#D4AF37]">
              Aakar Aesthetics · Mumbai Naka, Nashik
            </p>

            <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-white mt-4 leading-tight max-w-3xl mx-auto">
              Plan your mommy makeover with Dr.
              <span className="block text-[#D4AF37]">Kiran Nerkar</span>
            </h2>

            <p className="text-sm leading-6 text-white/70 max-w-2xl mx-auto mt-5">
              Discuss your treatment goals, suitable procedures, recovery and
              personalised cost during a consultation.
            </p>

            <p className="text-xs text-white/60 mt-3">
              EMI options may be available for eligible patients through Bajaj
              Finance, subject to approval and applicable terms.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mt-7">
              <button
                type="button"
                onClick={onOpenAppointment}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#456D30] hover:bg-[#5B873D] text-white px-5 py-3 text-xs font-semibold shadow-md transition-all duration-300 hover:-translate-y-0.5"
              >
                <Calendar className="w-3.5 h-3.5 text-[#D4AF37]" />
                Book Your Consultation
                <ArrowRight className="w-3.5 h-3.5" />
              </button>

              <a
                href={PHONE_HREF}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/25 hover:border-[#D4AF37] hover:bg-white/5 text-white px-5 py-3 text-xs font-semibold transition-all duration-300"
              >
                <Phone className="w-3.5 h-3.5 text-[#D4AF37]" />
                Call Aakar Aesthetics
              </a>

              <a
                href={WHATSAPP_HREF}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/25 hover:border-[#D4AF37] hover:bg-white/5 text-white px-5 py-3 text-xs font-semibold transition-all duration-300"
              >
                <MessageCircle className="w-3.5 h-3.5 text-[#D4AF37]" />
                WhatsApp
              </a>
            </div>

            <p className="text-xs leading-5 text-white/50 mt-7">
              Treatment suitability and outcomes vary from patient to patient.
              Consultation is required for an individual treatment plan.
            </p>
          </div>
        </section>
      </main>
    </>
  );
};

export default Mommymakeover;