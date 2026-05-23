"use client";

import { useEffect, useState } from "react";

export default function ClassroomsPage() {
  const [name, setName] = useState("");
  const [classrooms, setClassrooms] = useState<any[]>([]);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editName, setEditName] = useState("");

  const loadClassrooms = async () => {
    const res = await fetch("/api/classroom");
    const data = await res.json();
    setClassrooms(data);
  };

  const addClassroom = async () => {
    if (!name) return;

    await fetch("/api/classroom", {
      method: "POST",
      body: JSON.stringify({ name }),
    });

    setName("");
    loadClassrooms();
  };

  const deleteClassroom = async (id: number) => {
    await fetch("/api/classroom", {
      method: "DELETE",
      body: JSON.stringify({ id }),
    });

    setClassrooms(classrooms.filter((c) => c.id !== id));
  };

  const startEdit = (classroom: any) => {
    setEditingId(classroom.id);
    setEditName(classroom.name);
  };

  const saveEdit = async () => {
    const res = await fetch("/api/classroom", {
      method: "PUT",
      body: JSON.stringify({
        id: editingId,
        name: editName,
      }),
    });

    const updated = await res.json();

    setClassrooms(
      classrooms.map((c) => (c.id === editingId ? updated : c))
    );

    setEditingId(null);
    setEditName("");
  };

  useEffect(() => {
    loadClassrooms();
  }, []);

  return (
    <main className="min-h-screen bg-slate-950 text-white p-10">
      <h1 className="text-4xl font-bold mb-6">🏫 Класстар</h1>

      <div className="flex gap-3 mb-8">
        <input
          placeholder="Мисалы: 11-Б"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="bg-white text-black px-4 py-3 rounded-xl"
        />

        <button
          onClick={addClassroom}
          className="bg-green-500 px-5 py-3 rounded-xl font-bold"
        >
          Кошуу
        </button>
      </div>

      <div className="space-y-3">
        {classrooms.map((c) => (
          <div key={c.id} className="bg-white/10 p-4 rounded-xl">
            {editingId === c.id ? (
              <div className="flex gap-3">
                <input
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                  className="bg-white text-black px-4 py-3 rounded-xl"
                />

                <button
                  onClick={saveEdit}
                  className="bg-blue-500 px-4 py-2 rounded-xl"
                >
                  💾 Сактоо
                </button>

                <button
                  onClick={() => setEditingId(null)}
                  className="bg-gray-500 px-4 py-2 rounded-xl"
                >
                  ❌ Жабуу
                </button>
              </div>
            ) : (
              <div className="flex justify-between items-center">
                <p className="text-xl font-bold">{c.name}</p>

                <div className="flex gap-3">
                  <button
                    onClick={() => startEdit(c)}
                    className="bg-blue-500 px-4 py-2 rounded-xl"
                  >
                    ✏️ Өзгөртүү
                  </button>

                  <button
                    onClick={() => deleteClassroom(c.id)}
                    className="bg-red-500 px-4 py-2 rounded-xl"
                  >
                    🗑️ Өчүрүү
                  </button>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </main>
  );
}