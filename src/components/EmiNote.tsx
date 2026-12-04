import React from "react";
import { BadgePercent } from "lucide-react";

// EMI details – keep in one place so every page shows the same terms.
export const EMI = {
  partner: "Bajaj Finance",
  limit: "₹1.5 lakh",
  interest: "0% interest",
};

type Props = { compact?: boolean; dark?: boolean };

const EmiNote: React.FC<Props> = ({ compact = false, dark = false }) => (
  <div
    className={`rounded-2xl border p-5 ${
      dark ? "border-[#D4AF37]/40 bg-white/5 text-white" : "border-[#D4AF37]/40 bg-[#FBF7EA] text-[#1F2925]"
    }`}
  >
    <div className="flex items-start gap-3">
      <BadgePercent className="w-6 h-6 shrink-0 text-[#D4AF37]" />
      <div>
        <p className={`font-serif font-bold ${compact ? "text-lg" : "text-xl"}`}>
          Easy EMI: {EMI.interest} with {EMI.partner}
        </p>
        <p className={`mt-1 text-sm leading-6 ${dark ? "text-white/80" : "text-gray-700"}`}>
          EMI of up to {EMI.limit} at {EMI.interest} through {EMI.partner} is available for all surgeries at
          Aakar Aesthetics. Ask our team at your consultation.
        </p>
        <p className={`mt-1 text-[11px] ${dark ? "text-white/50" : "text-gray-500"}`}>
          Subject to {EMI.partner} approval and terms.
        </p>
      </div>
    </div>
  </div>
);

export default EmiNote;
