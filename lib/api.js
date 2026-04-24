const BASE_URL = "http://localhost:8080/api/v1/students";

// GET all students
export async function getStudents() {
  const res = await fetch(BASE_URL, { cache: "no-store" });
  const data = await res.json();
  return data.payload;
}

// GET by id
export async function getStudentById(id) {
  const res = await fetch(`${BASE_URL}/${id}`);
  const data = await res.json();
  return data.payload;
}

// CREATE
export async function createStudent(student) {
  const res = await fetch(BASE_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(student),
  });

  return await res.json();
}

// UPDATE
export async function updateStudent(id, student) {
  const res = await fetch(`${BASE_URL}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(student),
  });

  return await res.json();
}

// DELETE
export async function deleteStudent(id) {
  const res = await fetch(`${BASE_URL}/${id}`, {
    method: "DELETE",
  });

  return await res.json();
}