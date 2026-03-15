"use client";

import { useState, useRef, useEffect } from "react";
import { Check, Trash2, Pencil, X } from "lucide-react";
import type { Todo } from "@/src/lib/api/api-types";
import { cn } from "@/lib/utils";

interface TodoItemProps {
  todo: Todo;
  onToggle: (id: number) => void;
  onDelete: (id: number) => void;
  onEdit: (id: number, title: string) => void;
}

const TodoItem = ({ todo, onToggle, onDelete, onEdit }: TodoItemProps) => {
  const [editing, setEditing] = useState(false);
  const [editValue, setEditValue] = useState(todo.description);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (editing) inputRef.current?.focus();
  }, [editing]);

  const commitEdit = () => {
    const trimmed = editValue.trim();
    if (trimmed && trimmed !== todo.description) {
      onEdit(todo.id, trimmed);
    } else {
      setEditValue(todo.description);
    }
    setEditing(false);
  };

  return (
    <div className="group flex items-center gap-3 rounded-xl bg-card p-4 shadow-sm transition-all hover:shadow-md">
      {/* checkbox */}
      <button
        onClick={() => onToggle(todo.id)}
        className={cn(
          "flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 transition-colors",
          todo.completed
            ? "border-transparent bg-[hsl(var(--todo-complete))]"
            : "border-muted-foreground/40 hover:border-foreground/60"
        )}
        aria-label={todo.completed ? "Mark incomplete" : "Mark complete"}
      >
        {todo.completed && (
          <Check className="h-3 w-3 text-[hsl(var(--todo-complete-foreground))]" strokeWidth={3} />
        )}
      </button>

      {/* title / edit */}
      {editing ? (
        <input
          ref={inputRef}
          value={editValue}
          onChange={(e) => setEditValue(e.target.value)}
          onBlur={commitEdit}
          onKeyDown={(e) => {
            if (e.key === "Enter") commitEdit();
            if (e.key === "Escape") {
              setEditValue(todo.description);
              setEditing(false);
            }
          }}
          className="flex-1 rounded-md bg-secondary px-2 py-1 text-sm outline-none ring-1 ring-border focus:ring-foreground/20"
        />
      ) : (
        <span
          onDoubleClick={() => setEditing(true)}
          className={cn(
            "flex-1 text-sm transition-colors select-none",
            todo.completed && "text-muted-foreground line-through"
          )}
        >
          {todo.description}
        </span>
      )}

      {/* actions */}
      <div className="flex shrink-0 items-center gap-1 opacity-0 transition-opacity group-hover:opacity-100">
        {editing ? (
          <button
            onClick={() => {
              setEditValue(todo.description);
              setEditing(false);
            }}
            className="rounded-lg p-1.5 text-muted-foreground hover:bg-secondary hover:text-foreground transition-colors"
            aria-label="Cancel edit"
          >
            <X className="h-4 w-4" />
          </button>
        ) : (
          <button
            onClick={() => setEditing(true)}
            className="rounded-lg p-1.5 text-muted-foreground hover:bg-secondary hover:text-foreground transition-colors"
            aria-label="Edit todo"
          >
            <Pencil className="h-4 w-4" />
          </button>
        )}
        <button
          onClick={() => onDelete(todo.id)}
          className="rounded-lg p-1.5 text-muted-foreground hover:bg-destructive/10 hover:text-destructive transition-colors"
          aria-label="Delete todo"
        >
          <Trash2 className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
};

export default TodoItem;
