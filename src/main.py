import sys
import os
import pathlib

# Add the project root to sys.path
# This ensures that 'src' can be imported correctly when running from subdirectories.
project_root = pathlib.Path(__file__).parent.parent.resolve()
sys.path.insert(0, str(project_root))

from src.core.task_manager import TaskManager
from src.cli.menu import (
    handle_add_task, 
    handle_view_tasks, 
    handle_update_task,
    handle_delete_task,
    handle_toggle_task
)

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
    print("-----------------------------")

def main():
    """Main application loop."""
    task_manager = TaskManager() # Initialize TaskManager once

    while True:
        clear_screen()
        display_menu()
        
        choice = input("Enter your choice: ").strip()

        if choice == '1':
            handle_add_task(task_manager)
        elif choice == '2':
            handle_view_tasks(task_manager)
        elif choice == '3': # Handle update task
            handle_update_task(task_manager)
        elif choice == '4': # Handle delete task
            handle_delete_task(task_manager)
        elif choice == '5': # Handle toggle task
            handle_toggle_task(task_manager)
        elif choice == '6':
            print("Exiting application. Goodbye!")
            sys.exit()
        else:
            print("Invalid choice. Please enter a number from the menu.")


if __name__ == "__main__":
    main()
