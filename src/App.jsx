import { useState, useEffect } from "react";
import Closing from "../src/assets/components/closing";
import Input from "../src/assets/components/input";
import RadioGroup from "../src/assets/components/radioGroup";
import Button from "../src/assets/components/button";
import Card from "../src/assets/components/card";

function App() {
  const [todos, setTodos] = useState(() => {
    const saved = localStorage.getItem("todos");
    return saved ? JSON.parse(saved) : [];
  });

  const [form, setForm] = useState({ title: "", desc: "", status: "To do" });
  const [editIndex, setEditIndex] = useState(null); // buat tau lagi edit todo mana

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const [error, setError] = useState("");

  const handleSubmit = () => {
    // ✅ Cek input kosong
    if (!form.title.trim() || !form.desc.trim()) {
      setError("judul dan deskripsi tidak boleh kosong");
      return;
    }
    setError(""); // clear error kalau sukses
    if (editIndex !== null) {
      // kalau lagi edit → update todo
      const updated = [...todos];
      updated[editIndex] = form;
      setTodos(updated);
      setEditIndex(null);
    } else {
      // kalau tambah baru
      setTodos([...todos, form]);
    }

    // reset form setelah simpan
    setForm({ title: "", desc: "", status: "To do" });
  };

  const handleDelete = (index) => {
    const filtered = todos.filter((_, i) => i !== index);
    setTodos(filtered);
  };

  const handleEdit = (index) => {
    setForm(todos[index]);
    setEditIndex(index);
  };

  return (
    <main className="flex flex-col items-center justify-between min-h-screen h-fit bg-gray-100 text-black font-medium px-6">
      <Closing text="To do List"/>

      <div className=" flex-col flex justify-center items-center my-20 border-3 p-5 rounded-3xl w-full max-w-[1000px] bg-gray-200 shadow-2xl">
        <div className="justify-center items-center flex flex-col md:flex-row w-full max-w-[900px] gap-7">
          <Input
            label="Judul"
            name="title"
            value={form.title}
            onChange={handleChange}
            placeholder="Masukan judul..."
          />
          <Input
            label="Deskripsi"
            name="desc"
            type="textarea"
            value={form.desc}
            onChange={handleChange}
            placeholder="Masukan deskripsi."
          />
        </div>

        <div className="w-full flex flex-col gap-5 justify-center items-center mt-5">
          <RadioGroup
            label="status"
            name="status"
            options={["To do", "In Progress", "Done"]}
            value={form.status}
            onChange={handleChange}
          />
          {error && <p className="text-red-500">{error}</p>}
          <Button onClick={handleSubmit}>
            {editIndex !== null ? "Update" : "Tambah"}
          </Button>
        </div>
      </div>

      {/* List Card */}
      <div className="w-full justify-center items-center flex mb-20 gap-5 flex-wrap h-fit">
        {todos.map((todo, i) => (
          <Card
            key={i}
            title={todo.title}
            desc={todo.desc}
            status={todo.status}
            onEdit={() => handleEdit(i)}
            onDelete={() => handleDelete(i)}
          />
        ))}
      </div>

      <Closing text="Copyright 2025" />
    </main>
  );
}

export default App;
