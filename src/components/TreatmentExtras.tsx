import React from "react";
import { Link } from "react-router-dom";
import { IndianRupee, ShieldCheck, Award, ArrowRight, MapPin } from "lucide-react";
import { treatmentSeo } from "../data/treatmentSeo";
import EmiNote from "./EmiNote";

type Props = { id: keyof typeof treatmentSeo | string };

/**
 * SEO block added near the end of every treatment page:
 * cost factors, risks (where the page had none), surgeon box,
 * related-treatment links with keyword anchors and outstation patients.
 */
const TreatmentExtras: React.FC<Props> = ({ id }) => {
  const data = treatmentSeo[id];
  if (!data) return null;

  const costTitle = `Cost of ${data.name}${data.aka ? ` (${data.aka})` : ""} in Nashik`;

  return (
    <section className="bg-[#F9F8F3] py-14 lg:py-20 border-t border-[#456D30]/10">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 grid gap-8 lg:grid-cols-2">
        {/* COST */}
        <div
          className={`rounded-3xl bg-white p-7 sm:p-9 shadow-sm border border-gray-100 ${
            !data.risks && !data.showSurgeon ? "lg:col-span-2" : ""
          }`}
        >
          <div className="flex items-center gap-2 text-[#456D30] text-xs font-bold uppercase tracking-wider">
            <IndianRupee className="w-4 h-4 text-[#D4AF37]" /> Cost guide
          </div>
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#1F2925] mt-3">{costTitle}</h2>
          <p className="mt-4 text-sm sm:text-base leading-7 text-gray-600">
            The cost of {data.name.toLowerCase()} in Nashik is different for every patient. The exact cost can only be
            given after a consultation and examination. The main things that affect the price are:
          </p>
          <ul className="mt-4 space-y-2 text-sm sm:text-base text-gray-700 list-disc pl-5">
            {data.costFactors.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
          <div className="mt-5">
            <EmiNote compact />
          </div>
        </div>

        {/* RISKS or SURGEON */}
        {(data.risks || data.showSurgeon) && (
        <div className="space-y-8">
          {data.risks && (
            <div className="rounded-3xl bg-white p-7 sm:p-9 shadow-sm border border-gray-100">
              <div className="flex items-center gap-2 text-[#456D30] text-xs font-bold uppercase tracking-wider">
                <ShieldCheck className="w-4 h-4 text-[#D4AF37]" /> Safety
              </div>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#1F2925] mt-3">
                Risks and Safety of {data.name}
              </h2>
              <p className="mt-4 text-sm sm:text-base leading-7 text-gray-600">
                Every surgery carries some risk. Dr. Nerkar explains the risks that apply to you during your
                consultation. Possible risks include:
              </p>
              <ul className="mt-4 space-y-2 text-sm sm:text-base text-gray-700 list-disc pl-5">
                {data.risks.map((r) => (
                  <li key={r}>{r}</li>
                ))}
              </ul>
            </div>
          )}

          {data.showSurgeon && (
            <div className="rounded-3xl bg-[#1F2925] p-7 sm:p-9 text-white">
              <div className="flex items-center gap-2 text-[#D4AF37] text-xs font-bold uppercase tracking-wider">
                <Award className="w-4 h-4" /> Your surgeon
              </div>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold mt-3">
                {data.name} by Dr. Kiran Nerkar, Plastic Surgeon in Nashik
              </h2>
              <p className="mt-4 text-sm sm:text-base leading-7 text-white/80">
                MBBS (B. J. Government Medical College, Pune), DNB (Plastic Surgery), MNAMS. Plastic, aesthetic and
                reconstructive surgeon at Aakar Aesthetics, Mumbai Naka, Nashik.
              </p>
              <Link
                to="/about/"
                className="mt-5 inline-flex items-center gap-2 text-[#D4AF37] font-semibold text-sm hover:text-white"
              >
                About Dr. Kiran Nerkar <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          )}
        </div>
        )}

        {/* RELATED */}
        <div className="lg:col-span-2 rounded-3xl bg-white p-7 sm:p-9 shadow-sm border border-gray-100">
          <h2 className="font-serif text-2xl font-bold text-[#1F2925]">Related Treatments at Aakar Aesthetics</h2>
          <div className="mt-5 flex flex-wrap gap-3">
            {data.related.map((l) => (
              <Link
                key={l.to + l.label}
                to={l.to}
                className="inline-flex items-center gap-2 rounded-full border border-[#456D30]/30 px-4 py-2 text-sm font-semibold text-[#456D30] hover:bg-[#456D30] hover:text-white transition-colors"
              >
                {l.label} <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            ))}
          </div>
          <p className="mt-6 flex items-start gap-2 text-sm leading-7 text-gray-600">
            <MapPin className="w-4 h-4 mt-1.5 shrink-0 text-[#D4AF37]" />
            <span>
              We also see patients from Sinnar, Igatpuri, Malegaon and nearby towns, and from{" "}
              <Link to="/plastic-surgeon-in-ahilyanagar/" className="font-semibold text-[#456D30] underline">
                Ahilyanagar
              </Link>{" "}
              and{" "}
              <Link to="/plastic-surgeon-in-dhule/" className="font-semibold text-[#456D30] underline">
                Dhule
              </Link>
              . Call or WhatsApp us to plan your visit.
            </span>
          </p>
        </div>
      </div>
    </section>
  );
};

export default TreatmentExtras;
