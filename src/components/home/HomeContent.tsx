"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { todoApi } from "@/src/lib/api/queries";
import SearchBar from "@/src/components/subui/SearchBar";
import AddTodo from "@/src/components/subui/AddTodo";
import TodoList from "@/src/components/subui/TodoList";
import ThemeToggle from "@/src/components/subui/ThemeToggle";
import TodoSkeleton from "@/src/components/subui/TodoSkeleton";

const HomeContent = () => {
  const queryClient = useQueryClient();
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [searchLoading, setSearchLoading] = useState(false);
  const debounceRef = useRef<ReturnType<typeof setTimeout>>();

  // Debounced search logic
  const handleSearch = useCallback((value: string) => {
    setSearch(value);
    setSearchLoading(true);
    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => {
      setDebouncedSearch(value);
      setSearchLoading(false);
    }, 300);
  }, []);

  // Fetch todos (server-side search enabled via debouncedSearch)
  const { data: response, isLoading } = useQuery({
    queryKey: ["todos", debouncedSearch],
    queryFn: () => todoApi.list(debouncedSearch),
  });

  const todos = response?.results || [];

  // Mutations
  const addMutation = useMutation({
    mutationFn: (text: string) => todoApi.create({ title: "", description: text, completed: false }),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["todos"] }),
    onError: () => toast.error("Failed to add todo"),
  });

  const toggleMutation = useMutation({
    mutationFn: ({ id, completed }: { id: number; completed: boolean }) =>
      todoApi.update({ id, data: { title: "", completed, description: todos.find(t => t.id === id)?.description || "" } }),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["todos"] }),
    onError: () => toast.error("Failed to update status"),
  });

  const deleteMutation = useMutation({
    mutationFn: (id: number) => todoApi.delete(id),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["todos"] }),
    onError: () => toast.error("Failed to delete todo"),
  });

  const editMutation = useMutation({
    mutationFn: ({ id, title }: { id: number; title: string }) =>
      todoApi.update({ id, data: { title: "", description: title, completed: todos.find(t => t.id === id)?.completed || false } }),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["todos"] }),
    onError: () => toast.error("Failed to rename todo"),
  });

  const completedCount = todos.filter((t) => t.completed).length;
  const showSkeleton = isLoading || searchLoading;

  return (
    <main className="flex min-h-screen items-start justify-center px-4 py-12 sm:py-20">
      <div className="w-full max-w-lg space-y-6">
        {/* Header */}
        <header className="flex items-start justify-between">
          <div className="space-y-1">
            <h1 className="text-3xl font-semibold tracking-tight">To‑Do</h1>
            {!isLoading && (
              <p className="text-sm text-muted-foreground">
                {completedCount} of {todos.length} completed
              </p>
            )}
          </div>
          <ThemeToggle />
        </header>

        {/* Search */}
        <SearchBar value={search} onChange={handleSearch} />

        {/* Add */}
        <AddTodo onAdd={(title) => addMutation.mutate(title)} isPending={addMutation.isPending} />

        {/* List */}
        <section>
          {showSkeleton ? (
            <TodoSkeleton />
          ) : todos.length === 0 ? (
            <p className="py-8 text-center text-sm text-muted-foreground">
              {debouncedSearch ? "No matching todos." : "All clear — add a task!"}
            </p>
          ) : (
            <TodoList
              todos={todos}
              onToggle={(id) => {
                const todo = todos.find(t => t.id === id);
                if (todo) toggleMutation.mutate({ id, completed: !todo.completed });
              }}
              onDelete={(id) => deleteMutation.mutate(id)}
              onEdit={(id, title) => editMutation.mutate({ id, title })}
            />
          )}
        </section>
      </div>
    </main>
  );
};

export default HomeContent;
