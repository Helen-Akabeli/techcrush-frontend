"use client";

import { Search } from "lucide-react";

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
}

const SearchBar = ({ value, onChange }: SearchBarProps) => (
  <div className="relative">
    <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
    <input
      type="text"
      placeholder="Search todos…"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="w-full rounded-xl border-0 bg-card py-3 pl-10 pr-4 text-sm shadow-sm outline-none ring-1 ring-border placeholder:text-muted-foreground focus:ring-2 focus:ring-foreground/20 transition-shadow"
    />
  </div>
);

export default SearchBar;
