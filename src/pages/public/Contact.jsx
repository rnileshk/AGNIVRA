import { useState } from "react";
import { ArrowRight } from "lucide-react";

const steps = ["Project Details", "Your Details", "Requirements", "Review"];

const categories = [
  "Website Development",
  "Mobile App Development",
  "AI & Machine Learning",
  "Cloud Solutions",
  "Software Development",
  "Cyber Security",
  "Data Engineering",
  "IT Consulting",
  "Other",
];

const budgets = [
  "₹10,000 - ₹25,000",
  "₹25,000 - ₹50,000",
  "₹50,000 - ₹1,00,000",
  "₹1,00,000 - ₹3,00,000",
  "₹3,00,000+",
];

const timelines = [
  "1 - 2 Weeks",
  "3 - 4 Weeks",
  "1 - 2 Months",
  "2 - 4 Months",
  "Flexible",
];

const Contact = () => {
  const [step, setStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);
  const [requestId, setRequestId] = useState("");
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    projectTitle: "",
    category: "",
    budget: "",
    timeline: "",
    description: "",
    fullName: "",
    email: "",
    phone: "",
    company: "",
    requirements: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const nextStep = () => {
    if (step < 4) {
      setStep(step + 1);
    } else {
      submitForm();
    }
  };

  const prevStep = () => {
    if (step > 1) {
      setStep(step - 1);
    }
  };

  const submitForm = async () => {
    try {
      setLoading(true);

      const response = await fetch(
        "http://localhost:8080/api/contact/request",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(form),
        }
      );

      if (!response.ok) {
        throw new Error("Failed to submit request");
      }

      const data = await response.json();

      setRequestId(data.requestId);
      setSubmitted(true);
    } catch (error) {
      console.error(error);
      alert("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const Field = ({ label, value }) => (
    <div className="rounded-sm border border-[#252525] bg-[#111] p-4">
      <p className="mb-2 text-[11px] uppercase tracking-wider text-[#f5a623]">
        {label}
      </p>

      <p className="text-[14px] text-gray-200">
        {value || "Not provided"}
      </p>
    </div>
  );

  if (submitted) {
    return (
      <section className="relative flex min-h-screen items-center justify-center overflow-hidden bg-black px-4 py-10 text-white">
        {/* Background Glow */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom,rgba(245,166,35,0.18),transparent_35%)]"></div>

        {/* Success Card */}
        <div className="relative z-10 mx-auto max-w-[620px] rounded-md border border-[#1f1f1f] bg-[#050505] px-6 py-12 text-center shadow-[0_0_45px_rgba(245,166,35,0.08)] sm:px-12">
          {/* Check Icon */}
          <div className="mx-auto mb-7 flex h-24 w-24 items-center justify-center rounded-full border-2 border-[#f5a623] text-[#f5a623]">
            <span className="text-5xl">✓</span>
          </div>

          {/* Title */}
          <h1 className="text-[30px] font-semibold text-white">
            Request Submitted Successfully!
          </h1>

          {/* Description */}
          <p className="mx-auto mt-4 max-w-[420px] text-[14px] leading-7 text-gray-400">
            Thank you for reaching out to us. Your request has been submitted
            successfully.
          </p>

          {/* Request ID */}
          <div className="mx-auto mt-7 max-w-[360px] rounded-md border border-[#b97819] bg-[#090909] px-6 py-5">
            <p className="text-[12px] font-semibold uppercase tracking-wider text-[#f5a623]">
              Your Request ID
            </p>

            <h2 className="mt-2 text-[24px] font-bold text-[#f5a623]">
              {requestId}
            </h2>
          </div>

          {/* Footer Text */}
          <p className="mx-auto mt-6 max-w-[380px] text-[13px] leading-6 text-gray-400">
            Our team will review your request and get back to you soon.
          </p>

          {/* Button */}
          <button
            onClick={() => {
              setSubmitted(false);
              setStep(1);

              setForm({
                projectTitle: "",
                category: "",
                budget: "",
                timeline: "",
                description: "",
                fullName: "",
                email: "",
                phone: "",
                company: "",
                requirements: "",
              });
            }}
            className="mt-7 rounded-sm bg-gradient-to-r from-[#c87512] to-[#f5b233] px-7 py-3 text-[13px] font-medium text-black transition hover:scale-105"
          >
            Go to Home
          </button>
        </div>
      </section>
    );
  }

  return (
    <section className="min-h-screen bg-black px-4 py-10 text-white sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-[1150px] gap-10 lg:grid-cols-[0.75fr_1.25fr]">
        {/* Left Side */}
        <div>
          <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#f5a623]">
            Request A Project
          </p>

          <h1 className="text-[34px] font-semibold leading-tight sm:text-[42px]">
            Tell us about your project
          </h1>

          <p className="mt-4 max-w-[380px] text-[14px] leading-[1.8] text-gray-400">
            Fill in the details below and our team will get back to you.
          </p>

          {/* Steps */}
          <div className="mt-10">
            {steps.map((item, index) => {
              const number = index + 1;
              const active = step === number;
              const completed = step > number;

              return (
                <div key={item} className="flex gap-4">
                  <div className="flex flex-col items-center">
                    <button
                      type="button"
                      onClick={() => setStep(number)}
                      className={`flex h-11 w-11 items-center justify-center rounded-full border text-[12px] transition ${
                        active
                          ? "border-[#f5a623] bg-[#f5a623] text-black"
                          : completed
                          ? "border-[#f5a623] text-[#f5a623]"
                          : "border-[#444] text-gray-300"
                      }`}
                    >
                      {String(number).padStart(2, "0")}
                    </button>

                    {index !== steps.length - 1 && (
                      <div
                        className={`h-12 w-px ${
                          completed ? "bg-[#f5a623]" : "bg-[#333]"
                        }`}
                      />
                    )}
                  </div>

                  <p
                    className={`pt-3 text-[14px] ${
                      active ? "text-white" : "text-gray-400"
                    }`}
                  >
                    {item}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Form Card */}
        <div className="rounded-md border border-[#1f1f1f] bg-[#090909] p-5 shadow-[0_0_40px_rgba(0,0,0,0.35)] sm:p-7">
          {/* STEP 1 */}
          {step === 1 && (
            <>
              <h2 className="mb-7 text-[22px] font-semibold">
                Project Details
              </h2>

              <div className="grid gap-5 md:grid-cols-2">
                <input
                  name="projectTitle"
                  value={form.projectTitle}
                  onChange={handleChange}
                  type="text"
                  placeholder="Project Title"
                  className="rounded-sm border border-[#252525] bg-[#151515] px-4 py-3 text-[13px] outline-none placeholder:text-gray-500 focus:border-[#f5a623]"
                />

                <select
                  name="category"
                  value={form.category}
                  onChange={handleChange}
                  className="rounded-sm border border-[#252525] bg-[#151515] px-4 py-3 text-[13px] outline-none focus:border-[#f5a623]"
                >
                  <option value="">Select Category</option>

                  {categories.map((item) => (
                    <option key={item}>{item}</option>
                  ))}
                </select>

                <select
                  name="budget"
                  value={form.budget}
                  onChange={handleChange}
                  className="rounded-sm border border-[#252525] bg-[#151515] px-4 py-3 text-[13px] outline-none focus:border-[#f5a623]"
                >
                  <option value="">Select Budget</option>

                  {budgets.map((item) => (
                    <option key={item}>{item}</option>
                  ))}
                </select>

                <select
                  name="timeline"
                  value={form.timeline}
                  onChange={handleChange}
                  className="rounded-sm border border-[#252525] bg-[#151515] px-4 py-3 text-[13px] outline-none focus:border-[#f5a623]"
                >
                  <option value="">Select Timeline</option>

                  {timelines.map((item) => (
                    <option key={item}>{item}</option>
                  ))}
                </select>

                <textarea
                  name="description"
                  value={form.description}
                  onChange={handleChange}
                  rows="5"
                  placeholder="Describe your project..."
                  className="md:col-span-2 rounded-sm border border-[#252525] bg-[#151515] px-4 py-3 text-[13px] outline-none placeholder:text-gray-500 focus:border-[#f5a623]"
                />
              </div>
            </>
          )}

          {/* STEP 2 */}
          {step === 2 && (
            <>
              <h2 className="mb-7 text-[22px] font-semibold">
                Your Details
              </h2>

              <div className="grid gap-5 md:grid-cols-2">
                <input
                  name="fullName"
                  value={form.fullName}
                  onChange={handleChange}
                  type="text"
                  placeholder="Full Name"
                  className="rounded-sm border border-[#252525] bg-[#151515] px-4 py-3 text-[13px] outline-none placeholder:text-gray-500 focus:border-[#f5a623]"
                />

                <input
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  type="email"
                  placeholder="Email Address"
                  className="rounded-sm border border-[#252525] bg-[#151515] px-4 py-3 text-[13px] outline-none placeholder:text-gray-500 focus:border-[#f5a623]"
                />

                <input
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  type="text"
                  placeholder="Phone Number"
                  className="rounded-sm border border-[#252525] bg-[#151515] px-4 py-3 text-[13px] outline-none placeholder:text-gray-500 focus:border-[#f5a623]"
                />

                <input
                  name="company"
                  value={form.company}
                  onChange={handleChange}
                  type="text"
                  placeholder="Company Name"
                  className="rounded-sm border border-[#252525] bg-[#151515] px-4 py-3 text-[13px] outline-none placeholder:text-gray-500 focus:border-[#f5a623]"
                />
              </div>
            </>
          )}

          {/* STEP 3 */}
          {step === 3 && (
            <>
              <h2 className="mb-7 text-[22px] font-semibold">
                Requirements
              </h2>

              <textarea
                name="requirements"
                value={form.requirements}
                onChange={handleChange}
                rows="9"
                placeholder="Enter project requirements..."
                className="w-full rounded-sm border border-[#252525] bg-[#151515] px-4 py-3 text-[13px] outline-none placeholder:text-gray-500 focus:border-[#f5a623]"
              />
            </>
          )}

          {/* STEP 4 */}
          {step === 4 && (
            <>
              <h2 className="mb-7 text-[22px] font-semibold">
                Review Project Request
              </h2>

              <div className="grid gap-4 md:grid-cols-2">
                <Field
                  label="Project Title"
                  value={form.projectTitle}
                />

                <Field label="Category" value={form.category} />

                <Field label="Budget" value={form.budget} />

                <Field label="Timeline" value={form.timeline} />

                <Field label="Full Name" value={form.fullName} />

                <Field label="Email" value={form.email} />

                <Field label="Phone" value={form.phone} />

                <Field label="Company" value={form.company} />

                <div className="md:col-span-2">
                  <Field
                    label="Short Description"
                    value={form.description}
                  />
                </div>

                <div className="md:col-span-2">
                  <Field
                    label="Requirements"
                    value={form.requirements}
                  />
                </div>
              </div>
            </>
          )}

          {/* Buttons */}
          <div className="mt-7 flex justify-end gap-3">
            <button
              type="button"
              onClick={prevStep}
              className="rounded-sm border border-[#333] px-6 py-3 text-[13px] text-white transition hover:border-[#f5a623] hover:text-[#f5a623]"
            >
              {step === 1 ? "Cancel" : "Back"}
            </button>

            <button
              type="button"
              onClick={nextStep}
              disabled={loading}
              className="flex items-center gap-2 rounded-sm bg-gradient-to-r from-[#c87512] to-[#f5b233] px-6 py-3 text-[13px] font-medium text-black transition hover:scale-105 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading
                ? "Submitting..."
                : step === 4
                ? "Submit"
                : "Next"}

              {!loading && <ArrowRight size={15} />}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;