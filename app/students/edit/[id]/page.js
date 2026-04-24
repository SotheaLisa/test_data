import { revalidatePath } from "next/cache";
import Link from "next/link";
import { redirect } from "next/navigation";

import { getStudentById, updateStudent } from "@/lib/api";

export default async function EditStudentPage({ params }) {
  const { id } = await params;
  const student = await getStudentById(id);

  async function updateStudentAction(formData) {
    "use server";

    const studentId = formData.get("id");

    await updateStudent(studentId, {
      firstName: formData.get("firstName"),
      lastName: formData.get("lastName"),
      email: formData.get("email"),
      department: formData.get("department"),
      createdAt: formData.get("createdAt"),
    });

    revalidatePath("/students");
    redirect("/students");
  }

  return (
    <div className="page-wrap">
      <div className="form-shell">
        <div className="form-card">
          <span className="eyebrow">Edit record</span>
          <h1>Edit Student</h1>
          <p>
            Update the existing student record and save the changes back to the
            list in one step.
          </p>

          <form action={updateStudentAction}>
            <input type="hidden" name="id" value={student.id} />
            <input
              type="hidden"
              name="createdAt"
              value={student.createdAt ?? ""}
            />

            <div className="form-grid">
              <div className="field">
                <label htmlFor="firstName">First Name</label>
                <input
                  id="firstName"
                  name="firstName"
                  defaultValue={student.firstName ?? ""}
                />
              </div>

              <div className="field">
                <label htmlFor="lastName">Last Name</label>
                <input
                  id="lastName"
                  name="lastName"
                  defaultValue={student.lastName ?? ""}
                />
              </div>

              <div className="field field--full">
                <label htmlFor="email">Email</label>
                <input
                  id="email"
                  name="email"
                  defaultValue={student.email ?? ""}
                />
              </div>

              <div className="field field--full">
                <label htmlFor="department">Department</label>
                <input
                  id="department"
                  name="department"
                  defaultValue={student.department ?? ""}
                />
              </div>
            </div>

            <div className="form-actions">
              <Link href="/students" className="button button--secondary">
                Back
              </Link>
              <button type="submit" className="button button--primary">
                Update Student
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
