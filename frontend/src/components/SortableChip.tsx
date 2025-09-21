import React from "react";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { GripVertical, X } from "lucide-react";

interface SortableChipProps {
  id: string;
  onRemove: (id: string) => void;
}

export default function SortableChip({ id, onRemove }: SortableChipProps) {
  const { attributes, listeners, setNodeRef, transform, transition } = useSortable({ id });

  const style: React.CSSProperties = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className="inline-flex items-center px-3 py-1 m-1 rounded bg-pink-400 text-white text-xs shadow"
    >
      {/* DRAG HANDLE */}
      <button
        {...listeners}
        {...attributes}
        tabIndex={0} // ensures keyboard sensors work
        className="mr-2 p-1 cursor-grab active:cursor-grabbing"
        //onPointerDown={(e) => e.stopPropagation()} // avoid bubbling into parent
      >
        <GripVertical size={14} />
      </button>

      <span className="truncate max-w-[160px]">{id}</span>

      {/* REMOVE BUTTON */}
      <button
        onPointerDown={(e) => {
          e.preventDefault(); // prevent drag start
          e.stopPropagation();
        }}
        onClick={(e) => {
          e.stopPropagation();
          onRemove(id);
        }}
        className="ml-2 p-1 hover:text-black"
      >
        <X size={12} />
      </button>
    </div>
  );
}


