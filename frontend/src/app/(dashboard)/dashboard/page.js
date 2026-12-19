"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { apiRequest } from "@/lib/api";
import StatCard from "@/components/StatCard";
import BookCard from "@/components/BookCard";
import BookFormModal from "@/components/BookFormModal";
import BookFilters from "@/components/BookFilters";

export default function DashboardPage() {
  const router = useRouter();
  const { user, loading, logout } = useAuth();

  const [books, setBooks] = useState([]);
  const [booksLoading, setBooksLoading] = useState(true);
  const [error, setError] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editingBook, setEditingBook] = useState(null);
  const [statusFilter, setStatusFilter] = useState("All");
  const [tagFilter, setTagFilter] = useState("All");

  useEffect(() => {
    if (!loading && !user) {
      router.replace("/login");
    }
  }, [loading, user, router]);

  useEffect(() => {
    if (!user) return;

    apiRequest("/api/books")
      .then((data) => setBooks(data.books))
      .catch((err) => setError(err.message))
      .finally(() => setBooksLoading(false));
  }, [user]);

  const handleLogout = async () => {
    await logout();
    router.push("/login");
  };

  const handleSaved = (savedBook) => {
    setBooks((current) => {
      const exists = current.some((b) => b._id === savedBook._id);
      if (exists) {
        return current.map((b) => (b._id === savedBook._id ? savedBook : b));
      }
      return [savedBook, ...current];
    });
  };

  const handleStatusChange = async (book, newStatus) => {
    if (newStatus === book.status) return;
    setError("");

    try {
      const data = await apiRequest(`/api/books/${book._id}`, {
        method: "PUT",
        body: JSON.stringify({ status: newStatus }),
      });
      handleSaved(data.book);
    } catch (err) {
      setError(err.message);
    }
  };

  const handleDelete = async (book) => {
    const confirmed = window.confirm(`Delete "${book.title}"?`);
    if (!confirmed) return;
    setError("");

    try {
      await apiRequest(`/api/books/${book._id}`, { method: "DELETE" });
      setBooks((current) => current.filter((b) => b._id !== book._id));
    } catch (err) {
      setError(err.message);
    }
  };

  const closeForm = () => {
    setShowForm(false);
    setEditingBook(null);
  };

  const clearFilters = () => {
    setStatusFilter("All");
    setTagFilter("All");
  };

  if (loading || !user) {
    return (
      <main className="flex min-h-screen items-center justify-center">
        <p className="text-sm text-muted">Loading...</p>
      </main>
    );
  }

  const total = books.length;
  const wantToRead = books.filter((b) => b.status === "Want to Read").length;
  const reading = books.filter((b) => b.status === "Reading").length;
  const completed = books.filter((b) => b.status === "Completed").length;

  const allTags = [...new Set(books.flatMap((b) => b.tags))].sort();
  const activeTag = allTags.includes(tagFilter) ? tagFilter : "All";
  const isFiltering = statusFilter !== "All" || activeTag !== "All";

  const visibleBooks = books.filter((b) => {
    const statusMatches = statusFilter === "All" || b.status === statusFilter;
    const tagMatches = activeTag === "All" || b.tags.includes(activeTag);
    return statusMatches && tagMatches;
  });

  return (
    <main className="mx-auto max-w-5xl px-4 py-10">
      <header className="flex items-center justify-between">
        <div>
          <h1 className="font-serif text-3xl font-semibold">
            {user.name}&apos;s Bookshelf
          </h1>
          <p className="mt-1 text-sm text-muted">{user.email}</p>
        </div>
        <button
          onClick={handleLogout}
          className="rounded-lg border border-sand px-4 py-2 text-sm font-medium transition hover:bg-sand"
        >
          Log out
        </button>
      </header>

      <section className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4">
        <StatCard label="Total books" value={total} />
        <StatCard label="Want to Read" value={wantToRead} />
        <StatCard label="Reading" value={reading} />
        <StatCard label="Completed" value={completed} />
      </section>

      <section className="mt-10">
        <div className="flex items-center justify-between">
          <h2 className="font-serif text-xl font-semibold">Your books</h2>
          <button
            onClick={() => setShowForm(true)}
            className="rounded-lg bg-moss px-4 py-2 text-sm font-medium text-white transition hover:bg-moss-dark"
          >
            Add book
          </button>
        </div>

        {books.length > 0 && (
          <BookFilters
            statusFilter={statusFilter}
            onStatusChange={setStatusFilter}
            tagFilter={activeTag}
            onTagChange={setTagFilter}
            tags={allTags}
            onClear={clearFilters}
            isFiltering={isFiltering}
          />
        )}

        {error && <p className="mt-4 text-sm text-danger">{error}</p>}

        {booksLoading ? (
          <p className="mt-4 text-sm text-muted">Loading your books...</p>
        ) : books.length === 0 ? (
          <p className="mt-4 text-sm text-muted">
            Your shelf is empty. Click &quot;Add book&quot; to start.
          </p>
        ) : visibleBooks.length === 0 ? (
          <p className="mt-4 text-sm text-muted">
            No books match these filters.
          </p>
        ) : (
          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {visibleBooks.map((book) => (
              <BookCard
                key={book._id}
                book={book}
                onStatusChange={handleStatusChange}
                onEdit={setEditingBook}
                onDelete={handleDelete}
              />
            ))}
          </div>
        )}
      </section>

      {(showForm || editingBook) && (
        <BookFormModal
          key={editingBook ? editingBook._id : "new"}
          book={editingBook}
          onClose={closeForm}
          onSaved={handleSaved}
        />
      )}
    </main>
  );
}