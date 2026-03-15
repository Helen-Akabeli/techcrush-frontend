"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { useIsMobile } from "@/hooks/use-mobile";
import TodoItem from "@/src/components/subui/TodoItem";
import type { Todo } from "@/src/lib/api/api-types";
import { ChevronLeft, ChevronRight } from "lucide-react";

const ITEMS_PER_PAGE = 5;
const INFINITE_BATCH = 5;

interface TodoListProps {
  todos: Todo[];
  onToggle: (id: number) => void;
  onDelete: (id: number) => void;
  onEdit: (id: number, title: string) => void;
}

const TodoList = ({ todos, onToggle, onDelete, onEdit }: TodoListProps) => {
  const isMobile = useIsMobile();
  const [page, setPage] = useState(1);
  const [visibleCount, setVisibleCount] = useState(INFINITE_BATCH);
  const sentinelRef = useRef<HTMLDivElement>(null);

  // Reset page/visible when todos change (e.g. search)
  useEffect(() => {
    setPage(1);
    setVisibleCount(INFINITE_BATCH);
  }, [todos.length]);

  // Infinite scroll observer for mobile
  const loadMore = useCallback(() => {
    setVisibleCount((prev) => Math.min(prev + INFINITE_BATCH, todos.length));
  }, [todos.length]);

  useEffect(() => {
    if (!isMobile) return;
    const el = sentinelRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) loadMore();
      },
      { rootMargin: "200px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [isMobile, loadMore]);

  if (todos.length === 0) {
    return null;
  }

  // Desktop: paginated
  if (!isMobile) {
    const totalPages = Math.ceil(todos.length / ITEMS_PER_PAGE);
    const safePage = Math.min(page, totalPages);
    const start = (safePage - 1) * ITEMS_PER_PAGE;
    const paginated = todos.slice(start, start + ITEMS_PER_PAGE);

    return (
      <div className="space-y-2">
        {paginated.map((todo) => (
          <TodoItem
            key={todo.id}
            todo={todo}
            onToggle={onToggle}
            onDelete={onDelete}
            onEdit={onEdit}
          />
        ))}

        {totalPages > 1 && (
          <div className="flex items-center justify-center gap-1 pt-3">
            <button
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={safePage === 1}
              className="flex h-8 w-8 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-secondary disabled:opacity-30"
              aria-label="Previous page"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>

            {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
              <button
                key={p}
                onClick={() => setPage(p)}
                className={`flex h-8 w-8 items-center justify-center rounded-lg text-sm font-medium transition-colors ${p === safePage
                    ? "bg-foreground text-background"
                    : "text-muted-foreground hover:bg-secondary"
                  }`}
              >
                {p}
              </button>
            ))}

            <button
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              disabled={safePage === totalPages}
              className="flex h-8 w-8 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-secondary disabled:opacity-30"
              aria-label="Next page"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        )}
      </div>
    );
  }

  // Mobile: infinite scroll
  const visible = todos.slice(0, visibleCount);
  const hasMore = visibleCount < todos.length;

  return (
    <div className="space-y-2">
      {visible.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onToggle={onToggle}
          onDelete={onDelete}
          onEdit={onEdit}
        />
      ))}
      {hasMore && (
        <div ref={sentinelRef} className="flex justify-center py-4">
          <div className="h-5 w-5 animate-spin rounded-full border-2 border-muted-foreground/30 border-t-foreground" />
        </div>
      )}
    </div>
  );
};

export default TodoList;
