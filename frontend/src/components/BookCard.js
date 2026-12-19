"use client";

const STATUSES = ["Want to Read", "Reading", "Completed"];

const STATUS_STYLES = {
  "Want to Read": "bg-sand text-ink",
  Reading: "bg-amber-100 text-amber-800",
  Completed: "bg-moss/10 text-moss",
};

export default function BookCard({
  book,
  onStatusChange,
  onEdit,
  onDelete,
}) {
  return (
    <div className="flex flex-col rounded-xl border border-sand bg-paper p-5">
      <div className="flex-1">
        <h3 className="font-serif text-lg font-semibold leading-snug">
          {book.title}
        </h3>
        <p className="mt-1 text-sm text-muted">by {book.author}</p>

        {book.tags.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-2">
            {book.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-sand px-2.5 py-0.5 text-xs text-muted"
              >
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>

      <div className="mt-4 flex items-center justify-between">
        <select
          value={book.status}
          onChange={(e) => onStatusChange(book, e.target.value)}
          className={`cursor-pointer rounded-full px-3 py-1 text-xs font-medium outline-none ${STATUS_STYLES[book.status]}`}
        >
          {STATUSES.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>

        <div className="flex gap-3 text-xs font-medium">
          <button
            onClick={() => onEdit(book)}
            className="text-moss hover:underline"
          >
            Edit
          </button>
          <button
            onClick={() => onDelete(book)}
            className="text-danger hover:underline"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}