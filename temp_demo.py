import sys
import os
import pathlib

# Add the project root to sys.path
project_root = pathlib.Path(__file__).parent.parent.resolve()
sys.path.insert(0, str(project_root))

from src.core.task_manager import TaskManager
from src.cli.menu import handle_add_task, handle_view_tasks, handle_update_task

def clear_screen():
    # Disabled for demonstration
    pass

def display_menu():
    print("\n--- Todo Application Menu ---")
    print("1. Add a new task")
    print("2. View all tasks")
    print("3. Update a task")
    print("4. Delete a task")
    print("5. Mark task complete/incomplete")
    print("6. Exit")
    print("-----------------------------")

def main_loop():
    task_manager = TaskManager()
    
    # Mocking inputs for demonstration: 
    # 1 (Add), "Finish Hackathon", 2 (View), 6 (Exit)
    inputs = iter(['1', 'Finish Hackathon', '', '2', '', '6'])
    
    def mock_input(prompt):
        print(f"{prompt}", end="")
        try:
            val = next(inputs)
            print(val)
            return val
        except StopIteration:
            return '6'

    # Patching input
    import builtins
    builtins.input = mock_input

    while True:
        clear_screen()
        display_menu()
        
        choice = input("Enter your choice: ").strip()

        if choice == '1':
            handle_add_task(task_manager)
            input("Press Enter to return to menu...")
        elif choice == '2':
            handle_view_tasks(task_manager)
            input("Press Enter to return to menu...")
        elif choice == '3':
            handle_update_task(task_manager)
            input("Press Enter to return to menu...")
        elif choice == '6':
            print("Exiting application. Goodbye!")
            return
        else:
            print("Invalid choice.")
            input("Press Enter to try again...")

if __name__ == "__main__":
    main_loop()
