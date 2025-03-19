"use client";

import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";
import { useRef } from "react";

export default function Component({ onChange }: { onChange?: (value: string) => void }) {
  const inputRef = useRef<HTMLInputElement>(null);
  return (
    <div className="relative w-64">
      <Input
        type="search"
        placeholder="Search..."
        className="pl-8"
        onChange={(e) => {
          onChange?.(e.target.value);
        }}
        ref={inputRef}
      />
      <Search className="absolute left-2.5 top-2.5 h-4 w-4 pointer-events-none opacity-50" />
    </div>
  );
}
