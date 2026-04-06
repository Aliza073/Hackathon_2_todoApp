"use client";

import TodoItem, { Todo } from "./TodoItem";

interface TodoListProps {
  todos: Todo[];
  onToggle: (id: string, current: boolean) => void;
  onDelete: (id: string) => void;
}

export default function TodoList({ todos, onToggle, onDelete }: TodoListProps) {
  if (todos.length === 0) {
    return (
      <div className="text-center py-16 px-4 bg-white rounded-lg shadow-md border border-gray-200 flex flex-col items-center justify-center">
        <h3 className="text-lg font-semibold text-gray-700 mb-3">No tasks found!</h3>
        <p className="text-gray-500 text-sm">
          Your task list is currently empty. Add a new task using the form above to get started.
        </p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden divide-y divide-gray-200">
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onToggle={onToggle}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}
