 
import React, { useState, useEffect } from "react";
 
export default function StudentPage() {
  const [formData, setFormData] = useState({ name: "", rollNo: "" });
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(false);

  // Fetch all students
  const fetchStudents = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/students");
      const data = await res.json();
      setStudents(data);
    } catch (error) {
      console.error("Error fetching students:", error);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.rollNo) return alert("Fill all fields");

    setLoading(true);
    try {
      const res = await fetch("http://localhost:5000/api/students", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();
      if (res.ok) {
        alert("Student added successfully!");
        setFormData({ name: "", rollNo: "" });
        fetchStudents(); // Refresh list
      } else {
        alert(data.message || "Error adding student");
      }
    } catch (error) {
      console.error("Error submitting data:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen  p-6 grid grid-cols-1 md:grid-cols-2 gap-6 ">
      {/* Form Section */}
      <div className="p-6 rounded-2xl shadow-md">
        <h2 className="text-xl font-semibold mb-4">Add New Student</h2>
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <input
            type="text"
            placeholder="Enter Name"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          />
          <input
            type="text"
            placeholder="Enter Roll No"
            value={formData.rollNo}
            onChange={(e) =>
              setFormData({ ...formData, rollNo: e.target.value })
            }
          />
          <button type="submit" disabled={loading}>
            {loading ? "Adding..." : "Add Student"}
          </button>
        </form>
      </div>

      {/* Display Section */}
      <div className="bg-white p-6 rounded-2xl shadow-md">
        <h2 className="text-xl font-semibold mb-4">All Students</h2>
        {students.length === 0 ? (
          <p className="text-gray-500">No students yet.</p>
        ) : (
          <div className="overflow-y-auto max-h-[400px]">
            <table className="w-full border">
              <thead>
                <tr className="bg-gray-100">
                  <th className="border px-4 py-2 text-left">ID</th>
                  <th className="border px-4 py-2 text-left">Name</th>
                  <th className="border px-4 py-2 text-left">Roll No</th>
                </tr>
              </thead>
              <tbody>
                {students.length > 0 && students.map((s) => (
                  <tr key={s.id}>
                    <td className="border px-4 py-2">{s.id}</td>
                    <td className="border px-4 py-2">{s.name}</td>
                    <td className="border px-4 py-2">{s.rollno}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

