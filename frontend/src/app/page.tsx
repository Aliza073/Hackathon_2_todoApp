"use client";

import { useState, useEffect } from "react";
import { PlusCircle, LogOut, Search, ArrowRight } from "lucide-react"; // Added Search icon for potential future use
import TodoList from "@/components/TodoList";
import { Todo } from "@/components/TodoItem"; // Assuming Todo type is exported from TodoItem
import { apiClient } from "@/lib/api";
import { authClient, useSession } from "@/lib/auth"; // Import authClient and useSession

export default function Dashboard() {
  const { data: session, status, loading } = useSession(); // Destructure session, status, and loading
  const [todos, setTodos] = useState<Todo[]>([]);
  const [newTodo, setNewTodo] = useState("");
  const [error, setError] = useState("");
  const [filter, setFilter] = useState<"all" | "active" | "completed">("all"); // State for filtering tasks

  // Redirect to login if unauthenticated
  useEffect(() => {
    if (status === "unauthenticated" && !loading) {
      window.location.href = "/login";
    }
  }, [status, loading]);

  // Fetch todos only if authenticated
  useEffect(() => {
    if (status === "authenticated") {
      fetchTodos();
    }
  }, [status]);

  const fetchTodos = async () => {
    try {
      const fetchedTodos = await apiClient.get("/todos");
      setTodos(fetchedTodos);
      setError(""); // Clear error on successful fetch
    } catch (err: any) {
      console.error("Failed to fetch todos:", err);
      setError(err.response?.data?.detail || "Failed to load tasks. Please try logging in again.");
      if (err.response?.status === 401 || err.response?.status === 403) {
          authClient.signOut();
      }
    }
  };

  const handleAddTodo = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTodo.trim()) return;

    try {
      const todo = await apiClient.post("/todos", { description: newTodo });
      setTodos([todo, ...todos]); // Add new todo to the top
      setNewTodo("");
    } catch (err: any) {
      console.error("Failed to add todo:", err);
      setError(err.response?.data?.detail || "Failed to add todo. Please check your connection and try again.");
      if (err.response?.status === 401 || err.response?.status === 403) {
          authClient.signOut();
      }
    }
  };

  const handleToggle = async (id: string, current: boolean) => {
    try {
      const updatedTodo = await apiClient.patch(`/todos/${id}`, { is_complete: !current });
      setTodos(todos.map(t => t.id === id ? updatedTodo : t));
    } catch (err: any) {
      console.error("Failed to toggle todo:", err);
      setError(err.response?.data?.detail || "Failed to update task status.");
      if (err.response?.status === 401 || err.response?.status === 403) {
          authClient.signOut();
      }
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await apiClient.delete(`/todos/${id}`);
      setTodos(todos.filter(t => t.id !== id));
    } catch (err: any) {
      console.error("Failed to delete todo:", err);
      setError(err.response?.data?.detail || "Failed to delete task.");
      if (err.response?.status === 401 || err.response?.status === 403) {
          authClient.signOut();
      }
    }
  };

  const filteredTodos = todos.filter(todo => {
    if (filter === "active") return !todo.is_complete;
    if (filter === "completed") return todo.is_complete;
    return true;
  });

  if (loading || status === "unauthenticated") {
    // Show a loading state or handle redirection if not authenticated
    return (
      <div className="flex items-center justify-center min-h-screen bg-gradient-to-r from-blue-50 to-indigo-50">
        <div className="text-center p-8">
          <p className="text-lg text-gray-600">Loading your tasks or redirecting...</p>
        </div>
      </div>
    );
  }

  // If authenticated, render the dashboard
  return (
    <div className="min-h-screen bg-gradient-to-r from-blue-50 to-indigo-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto bg-white rounded-3xl shadow-2xl p-8 sm:p-12">
        
        <header className="flex flex-col sm:flex-row items-center justify-between mb-8 pb-6 border-b border-gray-200">
          <div className="flex items-center gap-4 mb-4 sm:mb-0">
            <h1 className="text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-700">
              TaskMaster
            </h1>
            <span className="text-sm font-medium text-gray-500 hidden sm:inline-block">Your Productivity Hub</span>
          </div>
          <div className="flex items-center gap-4">
            {session?.user?.email && <span className="text-sm text-gray-600 font-semibold">Hello, {session.user.email.split('@')[0]}!</span>}
            <button
              onClick={() => authClient.signOut()}
              className="text-gray-400 hover:text-red-500 focus:outline-none focus:ring-2 focus:ring-red-300 rounded-full p-2 transition-colors duration-200"
              aria-label="Logout"
            >
              <LogOut size={24} />
            </button>
          </div>
        </header>

        {error && (
          <div className="mb-6 p-4 bg-red-50 border-l-4 border-red-500 text-red-700 rounded-lg shadow-sm text-sm flex items-center gap-3">
            <svg className="w-5 h-5 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleAddTodo} className="flex flex-col sm:flex-row gap-4 mb-8">
          <div className="flex-1 relative">
            <input
              type="text"
              value={newTodo}
              onChange={(e) => setNewTodo(e.target.value)}
              placeholder="Add a new task..."
              className="w-full pl-12 pr-4 py-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent shadow-sm text-lg placeholder-gray-400"
              maxLength={500}
            />
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none">
              <PlusCircle size={24} />
            </span>
          </div>
          <button
            type="submit"
            className="bg-gradient-to-r from-blue-600 to-indigo-700 hover:from-blue-700 hover:to-indigo-800 text-white font-bold py-4 px-6 rounded-xl shadow-lg shadow-blue-200 transition-all flex items-center justify-center gap-2 group disabled:opacity-70 disabled:cursor-not-allowed"
          >
            <span className="hidden sm:inline">Add Task</span>
            <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
          </button>
        </form>

        {/* Filter Buttons */}
        <div className="flex justify-center gap-4 mb-8">
          <button
            onClick={() => setFilter("all")}
            className={`px-5 py-2 rounded-full text-sm font-medium transition-colors duration-200 ${filter === "all" ? "bg-blue-600 text-white shadow-md" : "text-gray-600 hover:bg-gray-100"}`}
          >
            All Tasks
          </button>
          <button
            onClick={() => setFilter("active")}
            className={`px-5 py-2 rounded-full text-sm font-medium transition-colors duration-200 ${filter === "active" ? "bg-blue-600 text-white shadow-md" : "text-gray-600 hover:bg-gray-100"}`}
          >
            Active
          </button>
          <button
            onClick={() => setFilter("completed")}
            className={`px-5 py-2 rounded-full text-sm font-medium transition-colors duration-200 ${filter === "completed" ? "bg-blue-600 text-white shadow-md" : "text-gray-600 hover:bg-gray-100"}`}
          >
            Completed
          </button>
        </div>

        <TodoList
          todos={filteredTodos} // Use filtered todos
          onToggle={handleToggle}
          onDelete={handleDelete}
        />
      </div>
    </div>
  );
}
