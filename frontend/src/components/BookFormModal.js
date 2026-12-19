"use client";

import { useState } from "react";
import { apiRequest } from "@/lib/api";

const STATUSES = ["Want to Read", "Reading", "Completed"];

export default function BookFormModal({ book, onClose, onSaved }) {
  const isEditing = Boolean(book);

  const [title, setTitle] = useState(book?.title || "");
  const [author, setAuthor] = useState(book?.author || "");
  const [tagsText, setTagsText] = useState(book ? book.tags.join(", ") : "");
  const [status, setStatus] = useState(book?.status || "Want to Read");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);

    const tags = tagsText
      .split(",")
      .map((tag) => tag.trim())
      .filter((tag) => tag !== "");

    try {
      const path = isEditing ? `/api/books/${book._id}` : "/api/books";
      const data = await apiRequest(path, {
        method: isEditing ? "PUT" : "POST",
        body: JSON.stringify({ title, author, tags, status }),
      });

      onSaved(data.book);
      onClose();
    } catch (err) {
      setError(err.message);
      setSubmitting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-2xl border border-sand bg-paper p-6 shadow-lg"
        onClick={(e) => e.stopPropagation()}
      >
        <h2 className="font-serif text-2xl font-semibold">
          {isEditing ? "Edit book" : "Add a book"}
        </h2>

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          <div>
            <label className="mb-1 block text-sm font-medium">Title</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
              className="w-full rounded-lg border border-sand bg-white px-3 py-2 text-sm outline-none focus:border-moss"
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium">Author</label>
            <input
              type="text"
              value={author}
              onChange={(e) => setAuthor(e.target.value)}
              required
              className="w-full rounded-lg border border-sand bg-white px-3 py-2 text-sm outline-none focus:border-moss"
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium">Tags</label>
            <input
              type="text"
              value={tagsText}
              onChange={(e) => setTagsText(e.target.value)}
              placeholder="Self-help, Productivity"
              className="w-full rounded-lg border border-sand bg-white px-3 py-2 text-sm outline-none focus:border-moss"
            />
            <p className="mt-1 text-xs text-muted">Separate tags with commas.</p>
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium">Status</label>
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              className="w-full rounded-lg border border-sand bg-white px-3 py-2 text-sm outline-none focus:border-moss"
            >
              {STATUSES.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>

          {error && <p className="text-sm text-danger">{error}</p>}

          <div className="flex justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-sand px-4 py-2 text-sm font-medium transition hover:bg-sand"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="rounded-lg bg-moss px-4 py-2 text-sm font-medium text-white transition hover:bg-moss-dark disabled:opacity-60"
            >
              {submitting ? "Saving..." : "Save"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}