
import { useEffect, useRef, useState } from "react";
import "./ExitEnquiryPopup.css";

const API_URL = "https://testdemo.puvsoft.in/api/popup-enquiry";
// Production example:
// const API_URL = "https://your-api-domain.com/api/popup-enquiry";

export default function ExitEnquiryPopup() {
  const [isOpen, setIsOpen] = useState(false);
  const [requirement, setRequirement] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [whatsapp, setWhatsapp] = useState(false);

  const [formExpanded, setFormExpanded] = useState(false);
  const [captchaToken, setCaptchaToken] = useState("");
  const [captchaError, setCaptchaError] = useState("");

  const [successMessage, setSuccessMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [submittedSuccessfully, setSubmittedSuccessfully] = useState(false);

  const captchaRef = useRef(null);
  const captchaWidgetId = useRef(null);

  /* ============================================================
     OPEN POPUP AFTER 3 SECONDS
  ============================================================ */

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsOpen(true);
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  /* ============================================================
     GOOGLE RECAPTCHA
  ============================================================ */

  useEffect(() => {
    if (!formExpanded) {
      return;
    }

    if (!window.grecaptcha) {
      return;
    }

    if (!captchaRef.current) {
      return;
    }

    if (captchaWidgetId.current !== null) {
      return;
    }

    try {
      captchaWidgetId.current = window.grecaptcha.render(
        captchaRef.current,
        {
          sitekey:
            "6LcFi4IsAAAAAKs8mAdJ8wvaPwROdxDHEgvMmacD",

          callback: (token) => {
            setCaptchaToken(token);
            setCaptchaError("");
          },

          "expired-callback": () => {
            setCaptchaToken("");

            setCaptchaError(
              "CAPTCHA expired. Please complete it again."
            );
          },

          "error-callback": () => {
            setCaptchaToken("");

            setCaptchaError(
              "CAPTCHA could not load. Check your connection and site key."
            );
          },
        }
      );
    } catch (error) {
      console.error(
        "Google CAPTCHA render error:",
        error
      );

      setCaptchaError(
        "CAPTCHA could not load. Please refresh and try again."
      );
    }
  }, [formExpanded]);

  /* ============================================================
     CLOSE
  ============================================================ */

  const closePopup = () => {
    setIsOpen(false);
  };

  /* ============================================================
     ESC KEY
  ============================================================ */

  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === "Escape" && isOpen) {
        closePopup();
      }
    };

    document.addEventListener(
      "keydown",
      handleEscape
    );

    return () => {
      document.removeEventListener(
        "keydown",
        handleEscape
      );
    };
  }, [isOpen]);

  /* ============================================================
     REQUIREMENT
  ============================================================ */

  const handleRequirementChange = (event) => {
    const value = event.target.value;

    setRequirement(value);

    const hasRequirement =
      value.trim().length > 0;

    setFormExpanded(hasRequirement);

    if (!hasRequirement) {
      setErrorMessage("");
      setSuccessMessage("");
      setCaptchaError("");
    }
  };

  /* ============================================================
     PHONE
  ============================================================ */

  const handlePhoneChange = (event) => {
    const value = event.target.value
      .replace(/[^0-9]/g, "")
      .slice(0, 10);

    setPhone(value);
  };

  /* ============================================================
     SUBMIT
  ============================================================ */

  const handleSubmit = async (event) => {
    event.preventDefault();

    setErrorMessage("");
    setSuccessMessage("");
    setCaptchaError("");

    if (submittedSuccessfully) {
      return;
    }

    const message = requirement.trim();
    const phoneNumber = phone.trim();
    const emailValue = email.trim();

    /* Requirement */

    if (!message) {
      setErrorMessage(
        "Please enter your requirement."
      );
      return;
    }

    if (message.length > 5000) {
      setErrorMessage(
        "Your requirement is too long."
      );
      return;
    }

    /* Phone */

    if (!/^[6-9][0-9]{9}$/.test(phoneNumber)) {
      setErrorMessage(
        "Please enter a valid 10-digit Indian mobile number."
      );
      return;
    }

    /* Email */

    if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
        emailValue
      )
    ) {
      setErrorMessage(
        "Please enter a valid email address."
      );
      return;
    }

    /* WhatsApp */

    if (!whatsapp) {
      setErrorMessage(
        "Please confirm WhatsApp contact."
      );
      return;
    }

    /* CAPTCHA */

    if (!captchaToken) {
      setCaptchaError(
        "Please complete the CAPTCHA verification."
      );

      setErrorMessage(
        "Please complete the CAPTCHA verification."
      );

      return;
    }

    setSubmitting(true);

    try {
      const response = await fetch(API_URL, {
        method: "POST",

        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },

        body: JSON.stringify({
          requirement: message,
          phone: phoneNumber,
          email: emailValue,
          whatsapp: "Yes",
          captcha: captchaToken,
        }),
      });

      const result = await response.json();

      console.log(
        "Flask popup response:",
        response.status,
        result
      );

      if (!response.ok || !result.success) {
        throw new Error(
          result.message ||
            "The server could not process your enquiry."
        );
      }

      /* SUCCESS */

      setSubmittedSuccessfully(true);

      setSuccessMessage(
        "Thank you! Your enquiry has been sent successfully."
      );

      setErrorMessage("");

      setSubmitting(false);

      /* Keep popup expanded */

      setFormExpanded(true);

      /* Reset CAPTCHA */

      if (
        window.grecaptcha &&
        captchaWidgetId.current !== null
      ) {
        window.grecaptcha.reset(
          captchaWidgetId.current
        );
      }

      setCaptchaToken("");

    } catch (error) {
      console.error(
        "Popup form submission failed:",
        error
      );

      setErrorMessage(
        error.message ||
          "Unable to send your enquiry. Please try again."
      );

      setSubmitting(false);

      if (
        window.grecaptcha &&
        captchaWidgetId.current !== null
      ) {
        window.grecaptcha.reset(
          captchaWidgetId.current
        );
      }

      setCaptchaToken("");
    }
  };

  /* ============================================================
     DO NOT RENDER
  ============================================================ */

  return (
    <div
      className={`exit-enquiry-overlay ${
        isOpen ? "active" : ""
      }`}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          closePopup();
        }
      }}
    >
      <div
        className={`exit-enquiry-modal ${
          formExpanded
            ? "form-expanded"
            : ""
        }`}
      >
        {/* CLOSE */}

        <button
          type="button"
          className="exit-enquiry-close"
          onClick={closePopup}
          aria-label="Close enquiry popup"
        >
          &times;
        </button>

        {/* HEADING */}

        <div className="exit-enquiry-heading">
          {/* <h2>
            Struggling with Gynecomastia?
          </h2> */}

          <h3>
            "Take the First Step Towards a Confident You."
          </h3>
        </div>

        {/* DESCRIPTION */}

        <p className="exit-enquiry-description">
          Get expert guidance on male breast
          reduction surgery in Nashik. Share your
          concerns and connect with our specialist
          for a personalised consultation.
        </p>

        {/* FORM */}

        <form onSubmit={handleSubmit}>
          {/* REQUIREMENT */}

          <textarea
            className="exit-requirement"
            placeholder="Enter your requirement here..."
            maxLength={5000}
            required
            value={requirement}
            onChange={handleRequirementChange}
          />

          {/* CALLBACK */}

          <div className="exit-callback-section">
            <p className="exit-callback-line">
              Want a call back?{" "}
              <a
                href="tel:+919890844400"
                className="exit-callback-link"
              >
                Click here
              </a>
            </p>

            <p className="exit-callback-line">
              In a hurry?{" "}
              <a
                href="tel:+919890844400"
                className="exit-call-link"
              >
                Call us now 9890844400
              </a>
            </p>

            <p className="exit-call-note">
              *Please keep 0 or +91 before the
              number you dial
            </p>
          </div>

          {/* EXTRA FIELDS */}

          <div className="exit-extra-fields">
            <div className="exit-extra-fields-inner">

              {/* PHONE */}

              <label
                className="exit-form-label"
                htmlFor="exitPhone"
              >
                Your contact number
              </label>

              <div className="exit-phone-wrapper">
                <div className="exit-country-code">
                  <span
                    className="exit-india-flag"
                    aria-hidden="true"
                  >
                    🇮🇳
                  </span>

                  <span>+91</span>

                  <span
                    className="exit-country-arrow"
                    aria-hidden="true"
                  >
                    ▾
                  </span>
                </div>

                <input
                  type="tel"
                  id="exitPhone"
                  className="exit-phone-input"
                  placeholder="81234 56789"
                  maxLength={10}
                  inputMode="numeric"
                  autoComplete="tel-national"
                  pattern="[6-9][0-9]{9}"
                  value={phone}
                  onChange={handlePhoneChange}
                />
              </div>

              {/* WHATSAPP */}

              <label
                className="exit-whatsapp"
                htmlFor="exitWhatsapp"
              >
                <input
                  type="checkbox"
                  id="exitWhatsapp"
                  checked={whatsapp}
                  onChange={(event) =>
                    setWhatsapp(
                      event.target.checked
                    )
                  }
                />

                <span className="exit-whatsapp-text">
                  I want to chat over WhatsApp.
                </span>
              </label>

              {/* EMAIL */}

              <input
                type="email"
                className="exit-email-input"
                placeholder="youremail@gmail.com"
                autoComplete="email"
                maxLength={254}
                value={email}
                onChange={(event) =>
                  setEmail(event.target.value)
                }
              />

              <p className="exit-privacy-text">
                Rest assured, your details are secure
                with us.
              </p>

              {/* CAPTCHA */}

              <div className="exit-captcha-wrapper">
                <div
                  ref={captchaRef}
                  className="exit-captcha-widget"
                />

                {captchaError && (
                  <small
                    className="field-error"
                    role="alert"
                  >
                    {captchaError}
                  </small>
                )}
              </div>

              {/* SUBMIT */}

              <button
                type="submit"
                className="exit-submit-button"
                disabled={submitting || submittedSuccessfully}
              >
                {submitting
                  ? "Sending..."
                  : submittedSuccessfully
                  ? "Submitted"
                  : "Book Your Consultation"}
              </button>

              {/* SUCCESS */}

              {successMessage && (
                <div
                  className="exit-success-message"
                  role="status"
                >
                  {successMessage}
                </div>
              )}

              {/* ERROR */}

              {errorMessage && (
                <div
                  className="exit-error-message"
                  role="alert"
                >
                  {errorMessage}
                </div>
              )}

            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
