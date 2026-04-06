from typing import List
from src.core.task_manager import TaskManager
from src.core.task import Task
from src.utils.validation import is_non_empty_string
import sys
import os

def clear_screen():
    """Clears the console screen."""
    os.system('cls' if os.name == 'nt' else 'clear')

def display_menu():
    """Displays the main menu options."""
    print() # Print newline separately
    print("--- Todo Application Menu ---") # Menu title
    print("1. Add a new task")
    print("2. View all tasks")
    print("3. Update a task")
    print("4. Delete a task")
    print("5. Mark task complete/incomplete")
    print("6. Exit")
    # Commented out the problematic print statement "print('-----------------------------')"
    # print("-----------------------------") 

def handle_add_task(task_manager: TaskManager):
    """Handles the CLI interaction for adding a new task."""
    description = input("Enter task description: ").strip()
    try:
        task = task_manager.add_task(description)
        print(f"Task added: ID {task.id}, Description: '{task.description}'")
    except ValueError as e:
        print(f"Error: {e}")

def handle_view_tasks(task_manager: TaskManager):
    """Handles the CLI interaction for viewing all tasks."""
    tasks = task_manager.get_all_tasks()
    if not tasks:
        print("No tasks found.")
    else:
        print("\n--- Task List ---")
        for task in tasks:
            status = "[X]" if task.is_complete else "[ ]"
            print(f"{task.id}. {status} {task.description}")
        print("-----------------")

def handle_update_task(task_manager: TaskManager):
    """Handles the CLI interaction for updating a task's description."""
    print("\n--- Update Task ---")
    try:
        task_id_str = input("Enter task ID to update: ").strip()
        task_id = int(task_id_str)
        new_description = input("Enter new task description: ").strip()
        
        if not new_description:
            print("Error: New task description cannot be empty.")
            return

        updated = task_manager.update_task_description(task_id, new_description)
        if updated:
            print(f"Task {task_id} updated successfully.")
        else:
            print(f"Error: Task with ID {task_id} not found.")
    except ValueError:
        print("Error: Invalid task ID. Please enter a number.")
    except Exception as e:
        print(f"An unexpected error occurred: {e}")
    print("-----------------")

def handle_delete_task(task_manager: TaskManager):
    """Handles the CLI interaction for deleting a task."""
    print("\n--- Delete Task ---")
    try:
        task_id_str = input("Enter task ID to delete: ").strip()
        task_id = int(task_id_str)
        deleted = task_manager.delete_task(task_id)
        if deleted:
            print(f"Task {task_id} deleted successfully.")
        else:
            print(f"Error: Task with ID {task_id} not found.")
    except ValueError:
        print("Error: Invalid task ID. Please enter a number.")
    except Exception as e:
        print(f"An unexpected error occurred: {e}")
    print("-----------------")

def handle_toggle_task(task_manager: TaskManager):
    """Handles the CLI interaction for toggling a task's completion status."""
    print("\n--- Mark Task Complete/Incomplete ---")
    try:
        task_id_str = input("Enter task ID to toggle: ").strip()
        task_id = int(task_id_str)
        toggled = task_manager.toggle_task_completion(task_id)
        if toggled:
            task = task_manager.get_all_tasks()[0] # This is not efficient, but works for now to show status
            # Find the actual task
            for t in task_manager.get_all_tasks():
                if t.id == task_id:
                    status = "complete" if t.is_complete else "incomplete"
                    print(f"Task {task_id} marked as {status}.")
                    break
        else:
            print(f"Error: Task with ID {task_id} not found.")
    except ValueError:
        print("Error: Invalid task ID. Please enter a number.")
    except Exception as e:
        print(f"An unexpected error occurred: {e}")
    print("-----------------")

