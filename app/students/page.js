import Link from "next/link";
import { revalidatePath } from "next/cache";

import { deleteStudent, getStudents } from "@/lib/api";

export default async function StudentsPage() {
  const students = await getStudents();

  async function deleteStudentAction(formData) {
    "use server";

    const id = formData.get("id");
    await deleteStudent(id);
    revalidatePath("/students");
  }

  return (
    <div className="page-wrap">
      <section className="section-header">
        <div>
          <span className="eyebrow">Directory</span>
          <h1 className="section-title">Students List</h1>
          <p className="section-text">
            Browse, edit, and remove student records from a calmer interface
            with clearer actions and better spacing.
          </p>
        </div>

        <div className="section-actions">
          <Link href="/students/create" className="button button--primary">
            Create Student
          </Link>
        </div>
      </section>

      <div className="section-meta">
        <div className="stat-chip">
          <strong>{students.length}</strong>
          <span>Total students</span>
        </div>
        <div className="stat-chip">
          <strong>Live</strong>
          <span>Data pulled from your API</span>
        </div>
      </div>

      <section className="data-card" style={{ marginTop: 24 }}>
        <div className="table-wrap">
          <table className="table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Email</th>
                <th>Department</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {students.length === 0 ? (
                <tr>
                  <td colSpan="5" className="empty-state">
                    No students found yet.
                  </td>
                </tr>
              ) : (
                students.map((s) => (
                  <tr key={s.id}>
                    <td>#{s.id}</td>
                    <td className="student-name">
                      {s.firstName} {s.lastName}
                    </td>
                    <td className="student-email">{s.email}</td>
                    <td>
                      <span className="department-pill">{s.department}</span>
                    </td>
                    <td>
                      <div className="row-actions">
                        <Link
                          href={`/students/edit/${s.id}`}
                          className="button button--ghost"
                        >
                          Edit
                        </Link>

                        <form action={deleteStudentAction} className="inline-form">
                          <input type="hidden" name="id" value={s.id} />
                          <button type="submit" className="button button--danger">
                            Delete
                          </button>
                        </form>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
