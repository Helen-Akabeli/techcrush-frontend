"use client";

import { useState } from "react";
import { Plus } from "lucide-react";

interface AddTodoProps {
  onAdd: (title: string) => void;
  isPending?: boolean;
}

const AddTodo = ({ onAdd, isPending }: AddTodoProps) => {
  const [value, setValue] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = value.trim();
    if (!trimmed) return;
    onAdd(trimmed);
    setValue("");
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-2">
      <input
        type="text"
        placeholder="Add a new task…"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        disabled={isPending}
        className="flex-1 rounded-xl border-0 bg-card py-3 px-4 text-sm shadow-sm outline-none ring-1 ring-border placeholder:text-muted-foreground focus:ring-2 focus:ring-foreground/20 transition-shadow disabled:opacity-50"
      />
      <button
        type="submit"
        disabled={isPending || !value.trim()}
        className="flex h-[46px] w-[46px] shrink-0 items-center justify-center rounded-xl bg-foreground text-background shadow-sm transition-transform hover:scale-105 active:scale-95 disabled:opacity-50 disabled:hover:scale-100"
        aria-label="Add todo"
      >
        <Plus className="h-5 w-5" />
      </button>
    </form>
  );
};

export default AddTodo;
