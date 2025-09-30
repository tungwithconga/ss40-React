import { useEffect, useState } from "react";
import {
  getCategories,
  addCategory,
  updateCategory,
  deleteCategory
} from "../api";

export default function Categories() {
  const [categories, setCategories] = useState<any[]>([]);
  const [search, setSearch] = useState("");
  const [name, setName] = useState("");
  const [editId, setEditId] = useState<number | null>(null);

  const fetchData = async () => {
    const res = await getCategories({ q: search });
    setCategories(res.data);
  };

  useEffect(() => {
    fetchData();
  }, [search]);

  const handleSubmit = async () => {
    if (editId) {
      await updateCategory(editId, { name });
      setEditId(null);
    } else {
      await addCategory({ name });
    }
    setName("");
    fetchData();
  };

  const handleDelete = async (id: number) => {
    await deleteCategory(id);
    fetchData();
  };

  return (
    <div className="p-4">
      <h2 className="text-xl font-bold">Quản lý Danh mục</h2>

      <input
        placeholder="Tìm kiếm..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="border p-2 my-2"
      />

      <div className="my-2">
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Tên danh mục"
          className="border p-2"
        />
        <button
          onClick={handleSubmit}
          className="bg-blue-500 text-white px-4 py-2 ml-2"
        >
          {editId ? "Cập nhật" : "Thêm"}
        </button>
      </div>

      <table className="w-full border">
        <thead>
          <tr>
            <th className="border p-2">ID</th>
            <th className="border p-2">Tên</th>
            <th className="border p-2">Hành động</th>
          </tr>
        </thead>
        <tbody>
          {categories.map((c) => (
            <tr key={c.id}>
              <td className="border p-2">{c.id}</td>
              <td className="border p-2">{c.name}</td>
              <td className="border p-2">
                <button
                  onClick={() => {
                    setEditId(c.id);
                    setName(c.name);
                  }}
                  className="bg-yellow-500 text-white px-2 py-1 mr-2"
                >
                  Sửa
                </button>
                <button
                  onClick={() => handleDelete(c.id)}
                  className="bg-red-500 text-white px-2 py-1"
                >
                  Xóa
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
