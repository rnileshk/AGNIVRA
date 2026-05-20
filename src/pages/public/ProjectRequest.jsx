import React, { useState } from "react";
import { createProjectRequest } from "../../api/requestApi";
import ErrorMessage from "../../components/common/ErrorMessage";
import SuccessMessage from "../../components/common/SuccessMessage";

const ProjectRequest = () => {
  const [form, setForm] = useState({
    clientName: "",
    email: "",
    phone: "",
    companyName: "",
    projectTitle: "",
    projectCategory: "",
    budgetRange: "",
    timeline: "",
    description: "",
    requiredFeatures: "",
  });

  const [success, setSuccess] = useState("");
  const [requestId, setRequestId] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);
      setError("");
      setSuccess("");

      const response = await createProjectRequest(form);

      setSuccess(response.message || "Request submitted successfully");
      setRequestId(response.data?.requestId || "");

      setForm({
        clientName: "",
        email: "",
        phone: "",
        companyName: "",
        projectTitle: "",
        projectCategory: "",
        budgetRange: "",
        timeline: "",
        description: "",
        requiredFeatures: "",
      });
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to submit request"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-20">
      <div className="rounded-3xl bg-white p-8 shadow-sm">
        <h1 className="text-4xl font-black text-gray-900">
          Start Your Project
        </h1>

        <p className="mt-3 text-gray-500">
          Fill this form and our admin team will review your request.
        </p>

        <div className="mt-6 space-y-4">
          {success && (
            <SuccessMessage
              message={`${success} ${
                requestId ? `Your Request ID: ${requestId}` : ""
              }`}
            />
          )}

          {error && <ErrorMessage message={error} />}
        </div>

        <form
          onSubmit={handleSubmit}
          className="mt-8 grid gap-5 md:grid-cols-2"
        >
          <Input
            label="Client Name"
            name="clientName"
            value={form.clientName}
            onChange={handleChange}
          />

          <Input
            label="Email"
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
          />

          <Input
            label="Phone"
            name="phone"
            value={form.phone}
            onChange={handleChange}
          />

          <Input
            label="Company Name"
            name="companyName"
            value={form.companyName}
            onChange={handleChange}
          />

          <Input
            label="Project Title"
            name="projectTitle"
            value={form.projectTitle}
            onChange={handleChange}
          />

          <Input
            label="Project Category"
            name="projectCategory"
            placeholder="WEB_DEVELOPMENT / MOBILE_APP / AI"
            value={form.projectCategory}
            onChange={handleChange}
          />

          <Input
            label="Budget Range"
            name="budgetRange"
            value={form.budgetRange}
            onChange={handleChange}
          />

          <Input
            label="Timeline"
            name="timeline"
            value={form.timeline}
            onChange={handleChange}
          />

          <Textarea
            label="Description"
            name="description"
            value={form.description}
            onChange={handleChange}
          />

          <Textarea
            label="Required Features"
            name="requiredFeatures"
            value={form.requiredFeatures}
            onChange={handleChange}
          />

          <button
            type="submit"
            disabled={loading}
            className="md:col-span-2 rounded-2xl bg-gradient-to-r from-orange-500 to-red-600 py-4 text-sm font-black text-white shadow-lg disabled:opacity-60"
          >
            {loading ? "Submitting..." : "Submit Project Request"}
          </button>
        </form>
      </div>
    </div>
  );
};

const Input = ({
  label,
  name,
  value,
  onChange,
  type = "text",
  placeholder = "",
}) => (
  <div>
    <label className="mb-2 block text-sm font-bold text-gray-700">
      {label}
    </label>

    <input
      required
      type={type}
      name={name}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      className="w-full rounded-2xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-orange-500 focus:ring-4 focus:ring-orange-100"
    />
  </div>
);

const Textarea = ({ label, name, value, onChange }) => (
  <div className="md:col-span-2">
    <label className="mb-2 block text-sm font-bold text-gray-700">
      {label}
    </label>

    <textarea
      required
      rows="4"
      name={name}
      value={value}
      onChange={onChange}
      className="w-full rounded-2xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-orange-500 focus:ring-4 focus:ring-orange-100"
    />
  </div>
);

export default ProjectRequest;