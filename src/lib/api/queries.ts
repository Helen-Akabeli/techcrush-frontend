import { BACKEND_URL } from "../config";
import { PaginatedResponse, Todo, TodoCreateInput } from "./api-types";

const BASE_URL = `${BACKEND_URL}/api/todos`;

export const todoApi = {
  // GET all (Paginated)
  list: async (search?: string, page = 1): Promise<PaginatedResponse<Todo>> => {
    const url = new URL(`${BASE_URL}/`);
    url.searchParams.append("page", page.toString());
    if (search) url.searchParams.append("search", search);

    const res = await fetch(url.toString());
    if (!res.ok) throw new Error("Failed to fetch todos");
    return res.json();
  },

  // GET single
  get: async (id: number): Promise<Todo> => {
    const res = await fetch(`${BASE_URL}/${id}/`);
    if (!res.ok) throw new Error("Todo not found");
    return res.json();
  },

  // POST create
  create: async (data: TodoCreateInput): Promise<Todo> => {
    const res = await fetch(`${BASE_URL}/`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    return res.json();
  },

  // PUT update
  update: async ({ id, data }: { id: number; data: TodoCreateInput }): Promise<Todo> => {
    const res = await fetch(`${BASE_URL}/${id}/`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    return res.json();
  },

  // DELETE
  delete: async (id: number): Promise<void> => {
    const res = await fetch(`${BASE_URL}/${id}/`, { method: "DELETE" });
    if (!res.ok) throw new Error("Delete failed");
  },
};


// Fetching Data (useQuery)
// import { useQuery } from "@tanstack/react-query";

// const { data, isLoading } = useQuery({
//   queryKey: ["todos"],
//   queryFn: () => todoApi.list(),
// });

// Modifying Data (useMutation)
// import { useMutation, useQueryClient } from "@tanstack/react-query";

// const queryClient = useQueryClient();

// const deleteMutation = useMutation({
//   mutationFn: (id: number) => todoApi.delete(id),
//   onSuccess: () => {
//     // Refresh the list after a successful delete
//     queryClient.invalidateQueries({ queryKey: ["todos"] });
//   },
// });