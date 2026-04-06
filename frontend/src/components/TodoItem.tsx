"use client";

import { Trash2, CheckCircle, Circle } from "lucide-react";
import { Todo } from "./TodoList"; // Import Todo type from TodoList

interface TodoItemProps {
  todo: Todo;
  onToggle: (id: string, current: boolean) => void;
  onDelete: (id: string) => void;
}

export default function TodoItem({ todo, onToggle, onDelete }: TodoItemProps) {
  return (
    <div className={`flex items-center justify-between p-5 transition-colors duration-200 ${todo.is_complete ? 'bg-gray-100 hover:bg-gray-200' : 'bg-white hover:bg-gray-50'} border-b border-gray-200 last:border-b-0`}>
      <div className="flex items-center gap-4 flex-1 min-w-0">
        <button 
          onClick={() => onToggle(todo.id, todo.is_complete)} 
          className="flex-shrink-0 focus:outline-none focus:ring-2 focus:ring-blue-500 rounded-full p-1"
          aria-label={todo.is_complete ? "Mark as not complete" : "Mark as complete"}
        >
          {todo.is_complete ? (
            <CheckCircle className="h-6 w-6 text-green-500 transition-colors duration-200" />
          ) : (
            <Circle className="h-6 w-6 text-gray-400 hover:text-blue-500 transition-colors duration-200" />
          )}
        </button>
        <span className={`flex-1 text-lg truncate ${todo.is_complete ? "line-through text-gray-500" : "text-gray-800"}`}>
          {todo.description}
        </span>
      </div>
      <div className="flex items-center gap-3 ml-4">
        <button
          onClick={() => onDelete(todo.id)}
          className="text-red-500 hover:text-red-700 focus:outline-none focus:ring-2 focus:ring-red-300 rounded-lg p-1 transition-colors duration-200"
          aria-label="Delete task"
        >
          <Trash2 size={20} />
        </button>
      </div>
    </div>
  );
}
