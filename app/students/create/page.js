"use client";

import { useState } from "react";
import { createStudent } from "@/lib/api";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function CreateStudent() {
  const router = useRouter();

  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    department: "",
    createdAt: new Date().toISOString(),
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await createStudent(form);
    router.push("/students");
  };

  return (
    <div className="page-wrap">
      <div className="form-shell">
        <div className="form-card">
          <span className="eyebrow">New record</span>
          <h1>Create Student</h1>
          <p>
            Add a student with a cleaner form layout, stronger contrast, and
            clearer actions.
          </p>

          <form onSubmit={handleSubmit}>
            <div className="form-grid">
              <div className="field">
                <label htmlFor="firstName">First Name</label>
                <input
                  id="firstName"
                  name="firstName"
                  placeholder="Sothea"
                  onChange={handleChange}
                />
              </div>

              <div className="field">
                <label htmlFor="lastName">Last Name</label>
                <input
                  id="lastName"
                  name="lastName"
                  placeholder="Lorn"
                  onChange={handleChange}
                />
              </div>

              <div className="field field--full">
                <label htmlFor="email">Email</label>
                <input
                  id="email"
                  name="email"
                  placeholder="student@example.com"
                  onChange={handleChange}
                />
              </div>

              <div className="field field--full">
                <label htmlFor="department">Department</label>
                <input
                  id="department"
                  name="department"
                  placeholder="Information Technology"
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="form-actions">
              <Link href="/students" className="button button--secondary">
                Cancel
              </Link>
              <button type="submit" className="button button--primary">
                Save Student
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
