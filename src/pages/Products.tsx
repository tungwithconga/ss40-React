import { useEffect, useState } from "react";
import {
  getProducts,
  addProduct,
  updateProduct,
  deleteProduct,
  getCategories
} from "../api";

export default function Products() {
  const [products, setProducts] = useState<any[]>([]);
  const [categories, setCategories] = useState<any[]>([]);
  const [form, setForm] = useState({ name: "", price: "", categoryId: "" });
  const [search, setSearch] = useState("");
  const [filterCat, setFilterCat] = useState("");
  const [editId, setEditId] = useState<number | null>(null);

  const [page, setPage] = useState(1);
  const limit = 5;

  const fetchData = async () => {
    const res = await getProducts({
      q: search,
      categoryId: filterCat || undefined,
      _page: page,
      _limit: limit
    });
    setProducts(res.data);
  };

  useEffect(() => {
    getCategories().then((res) => setCategories(res.data));
  }, []);

  useEffect(() => {
    fetchData();
  }, [search, filterCat, page]);

  const handleSubmit = async () => {
    if (editId) {
      await updateProduct(editId, { ...form, price: Number(form.price) });
      setEditId(null);
    } else {
      await addProduct({ ...form, price: Number(form.price) });
    }
    setForm({ name: "", price: "", categoryId: "" });
    fetchData();
  };

  const handleDelete = async (id: number) => {
    await deleteProduct(id);
    fetchData();
  };

  return (
    <div className="p-4">
      <h2 className="text-xl font-bold">Quản lý Sản phẩm</h2>

      <div className="flex gap-2 my-2">
        <input
          placeholder="Tìm kiếm..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="border p-2"
        />
        <select
          value={filterCat}
          onChange={(e) => setFilterCat(e.target.value)}
          className="border p-2"
        >
          <option value="">Tất cả danh mục</option>
          {categories.map((cat) => (
            <option key={cat.id} value={cat.id}>
              {cat.name}
            </option>
          ))}
        </select>
      </div>

      <div className="my-2">
        <input
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          placeholder="Tên sản phẩm"
          className="border p-2 mr-2"
        />
        <input
          type="number"
          value={form.price}
          onChange={(e) => setForm({ ...form, price: e.target.value })}
          placeholder="Giá"
          className="border p-2 mr-2"
        />
        <select
          value={form.categoryId}
          onChange={(e) => setForm({ ...form, categoryId: e.target.value })}
          className="border p-2 mr-2"
        >
          <option value="">Chọn danh mục</option>
          {categories.map((cat) => (
            <option key={cat.id} value={cat.id}>
              {cat.name}
            </option>
          ))}
        </select>
        <button
          onClick={handleSubmit}
          className="bg-blue-500 text-white px-4 py-2"
        >
          {editId ? "Cập nhật" : "Thêm"}
        </button>
      </div>

      <table className="w-full border">
        <thead>
          <tr>
            <th className="border p-2">ID</th>
            <th className="border p-2">Tên</th>
            <th className="border p-2">Giá</th>
            <th className="border p-2">Danh mục</th>
            <th className="border p-2">Hành động</th>
          </tr>
        </thead>
        <tbody>
          {products.map((p) => (
            <tr key={p.id}>
              <td className="border p-2">{p.id}</td>
              <td className="border p-2">{p.name}</td>
              <td className="border p-2">{p.price}</td>
              <td className="border p-2">
                {categories.find((c) => c.id == p.categoryId)?.name}
              </td>
              <td className="border p-2">
                <button
                  onClick={() => {
                    setEditId(p.id);
                    setForm({
                      name: p.name,
                      price: p.price,
                      categoryId: p.categoryId
                    });
                  }}
                  className="bg-yellow-500 text-white px-2 py-1 mr-2"
                >
                  Sửa
                </button>
                <button
                  onClick={() => handleDelete(p.id)}
                  className="bg-red-500 text-white px-2 py-1"
                >
                  Xóa
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="flex gap-2 mt-4">
        <button
          disabled={page === 1}
          onClick={() => setPage(page - 1)}
          className="px-3 py-1 border"
        >
          Trước
        </button>
        <span>Trang {page}</span>
        <button onClick={() => setPage(page + 1)} className="px-3 py-1 border">
          Sau
        </button>
      </div>
    </div>
  );
}
