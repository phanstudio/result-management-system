import { FormEvent, useState } from "react";
import PageSection from "../components/PageSection";
import { api } from "../lib/api";

const initialForm = {
  name: "",
  className: "",
  registrationNumber: ""
};

export default function RegistrationPage() {
  const [form, setForm] = useState(initialForm);
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitting(true);

    try {
      const created = await api.registerStudent(form);
      setMessage(`Student registered: ${created.name} (${created.registrationNumber})`);
      setForm(initialForm);
    } catch {
      setMessage("Registration failed. Check backend connection.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <PageSection title="Registration">
      <form className="space-y-3" onSubmit={handleSubmit}>
        <div>
          <label className="mb-1 block text-sm text-slate-600">Student Name</label>
          <input
            className="input"
            required
            value={form.name}
            onChange={(event) => setForm({ ...form, name: event.target.value })}
          />
        </div>
        <div>
          <label className="mb-1 block text-sm text-slate-600">Class</label>
          <input
            className="input"
            required
            value={form.className}
            onChange={(event) => setForm({ ...form, className: event.target.value })}
          />
        </div>
        <div>
          <label className="mb-1 block text-sm text-slate-600">Registration Number</label>
          <input
            className="input"
            required
            value={form.registrationNumber}
            onChange={(event) => setForm({ ...form, registrationNumber: event.target.value })}
          />
        </div>

        <button className="btn" disabled={submitting} type="submit">
          {submitting ? "Submitting..." : "Register Student"}
        </button>
      </form>

      {message && <p className="mt-3 text-sm text-slate-600">{message}</p>}
    </PageSection>
  );
}
