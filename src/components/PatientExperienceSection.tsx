import React from 'react';
import {
  testimonials,
  CLINIC_INFO
} from '../data/siteData';

import {
  Star,
  Quote
} from 'lucide-react';

interface PatientExperienceSectionProps {
  onOpenAppointment: () => void;
}

export const PatientExperienceSection: React.FC<
  PatientExperienceSectionProps
> = ({
  onOpenAppointment
}) => {

    const journeySteps = [
      {
        num: '01',
        title: 'Consultation',
        desc: 'Discuss your concerns, goals and relevant medical history.'
      },
      {
        num: '02',
        title: 'Treatment Planning',
        desc: 'Understand the suitable treatment approach and expected recovery based on your individual assessment.'
      },
      {
        num: '03',
        title: 'Surgery',
        desc: 'The procedure is performed according to the planned treatment approach.'
      },
      {
        num: '04',
        title: 'Recovery & Follow-Up',
        desc: 'Follow post-operative guidance and attend scheduled follow-ups as advised.'
      }
    ];

    return (
      <section
        id="gallery-section"
        className="py-16 sm:py-24 bg-[#eef5f7]/50"
      >

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* SECTION HEADER */}
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">

            <span className="
            text-xs
            uppercase
            tracking-widest
            text-[#7CA44C]
            font-semibold
            bg-[#456D30]/10
            px-3
            py-1
            rounded-full
          ">
              PATIENT JOURNEY & REVIEWS
            </span>

            <h2 className="
            font-serif
            text-3xl
            sm:text-4xl
            lg:text-5xl
            font-bold
            text-[#161d1f]
          ">
              The Aakar Patient Experience
            </h2>

            <p className="text-gray-600 text-base">
              From your very first inquiry through your full recovery,
              experience compassionate, world-class plastic surgery care
              in Nashik.
            </p>

          </div>


          {/* 4-STEP JOURNEY */}
          <div className="
          grid
          grid-cols-1
          md:grid-cols-2
          lg:grid-cols-4
          gap-6
          mb-20
        ">

            {journeySteps.map((step) => (

              <div
                key={step.num}
                className="
                bg-white
                p-6
                rounded-2xl
                border
                border-gray-200/80
                shadow-xs
                relative
                space-y-3
              "
              >

                <span className="
                font-serif
                text-4xl
                font-bold
                text-[#456D30]/20
                block
              ">
                  {step.num}
                </span>

                <h3 className="
                font-serif
                text-lg
                font-bold
                text-[#161d1f]
              ">
                  {step.title}
                </h3>

                <p className="
                text-xs
                text-gray-600
                leading-relaxed
              ">
                  {step.desc}
                </p>

              </div>

            ))}

          </div>


          {/* TESTIMONIAL HEADER */}
          <div className="text-center mb-10">

            <div className="
            inline-flex
            items-center
            gap-1.5
            text-[#D4AF37]
            bg-amber-50
            px-4
            py-1.5
            rounded-full
            border
            border-amber-200
            text-xs
            font-semibold
            mb-2
          ">

              <Star
                className="w-4 h-4 fill-[#D4AF37]"
              />

              <span>
                4.9 / 5.0 Star Rated Clinic on Google &
                Practo ({CLINIC_INFO.reviewsCount} Reviews)
              </span>

            </div>

            <h3 className="
            font-serif
            text-2xl
            sm:text-3xl
            font-bold
            text-[#161d1f]
          ">
              Reviews From Our Patients
            </h3>

          </div>


          {/* TESTIMONIAL CARDS */}
          <div className="
          grid
          grid-cols-1
          md:grid-cols-3
          gap-6
        ">

            {testimonials.map((t) => (

              <div
                key={t.id}
                className="
                bg-white
                p-6
                rounded-3xl
                border
                border-gray-200
                shadow-sm
                flex
                flex-col
                justify-between
                space-y-4
                relative
              "
              >

                <Quote className="
                w-8
                h-8
                text-[#456D30]/15
                absolute
                top-6
                right-6
              " />


                {/* REVIEW */}
                <div className="space-y-3">

                  {/* STARS */}
                  <div className="flex text-[#D4AF37]">

                    {[...Array(t.rating)].map((_, i) => (

                      <Star
                        key={i}
                        className="
                        w-4
                        h-4
                        fill-[#D4AF37]
                      "
                      />

                    ))}

                  </div>


                  {/* COMMENT */}
                  <p className="
                  text-xs
                  text-gray-700
                  leading-relaxed
                  italic
                ">
                    "{t.comment}"
                  </p>

                </div>


                {/* PATIENT INFO */}
                <div className="
                pt-3
                border-t
                border-gray-100
                flex
                items-center
                justify-between
                text-xs
              ">

                  <div>

                    <span className="
                    font-bold
                    text-gray-900
                    block
                  ">
                      {t.patientName}
                    </span>

                    <span className="
                    text-[11px]
                    text-[#456D30]
                    font-medium
                  ">
                      {t.procedure}
                    </span>

                  </div>

                  <span className="
                  text-[10px]
                  text-gray-400
                ">
                    {t.date}
                  </span>

                </div>

              </div>

            ))}

          </div>


          {/* TRUST BANNER / CTA */}
          <div className="
          mt-16
          bg-[#456D30]
          text-white
          p-8
          sm:p-10
          rounded-3xl
          shadow-xl
          flex
          flex-col
          lg:flex-row
          items-center
          justify-between
          gap-6
        ">

            {/* CTA TEXT */}
            <div className="
            space-y-2
            text-center
            lg:text-left
          ">

              <span className="
              text-xs
              font-semibold
              text-[#D4AF37]
              uppercase
              tracking-wider
            ">
                YOUR AESTHETIC GOALS MATTER
              </span>

              <h3 className="
              font-serif
              text-2xl
              sm:text-3xl
              font-bold
            ">
                Ready to Discuss Your Treatment Options?
              </h3>

              <p className="
              text-xs
              sm:text-sm
              text-white/80
              max-w-xl
            ">
                Book a consultation with Dr. Kiran Nerkar to
                understand your options and decide on the next
                step based on your individual needs.
              </p>

            </div>


            {/* BOOK CONSULTATION BUTTON */}
            <button
              type="button"
              onClick={onOpenAppointment}
              aria-label="Book a consultation"
              className="
              bg-white
              text-[#456D30]
              hover:bg-[#F9F8F3]
              px-8
              py-4
              rounded-full
              font-semibold
              text-sm
              transition-all
              duration-200
              shadow-md
              shrink-0
              transform
              active:scale-95
              cursor-pointer
              flex
              items-center
              justify-center
            "
            >
              Book a Consultation
            </button>

          </div>

        </div>

      </section>
    );
  };

export default PatientExperienceSection;