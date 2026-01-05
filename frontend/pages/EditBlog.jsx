import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../api/axios";

export default function EditBlog() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    title: "",
    content: "",
    image: null,
  });

  useEffect(() => {
    api.get(`/blogs/${id}`).then((res) => {
      setForm({
        title: res.data.title,
        content: res.data.content,
        image: null,
      });
    });
  }, [id]);

  const submitHandler = async (e) => {
    e.preventDefault();

    const data = new FormData();
    data.append("title", form.title);
    data.append("content", form.content);
    if (form.image) data.append("image", form.image);

    await api.put(`/blogs/${id}`, data);
    navigate(`/blog/${id}`);
  };

  return (
    <div className="max-w-2xl mx-auto p-6">
      <h2 className="text-xl text-white mb-4">Edit Blog</h2>

      <form onSubmit={submitHandler} className="space-y-4">
        <input
          value={form.title}
          className="w-full p-2 bg-ink rounded"
          onChange={(e) =>
            setForm({ ...form, title: e.target.value })
          }
        />

        <textarea
          rows="8"
          value={form.content}
          className="w-full p-2 bg-ink rounded"
          onChange={(e) =>
            setForm({ ...form, content: e.target.value })
          }
        />

        <input
          type="file"
          accept="image/*"
          onChange={(e) =>
            setForm({ ...form, image: e.target.files[0] })
          }
        />

        <button className="bg-accent px-4 py-2 rounded">
          Update
        </button>
      </form>
    </div>
  );
}