# Quickstart Guide: Evolution of Todo Phase I Console Application

This document provides conceptual instructions for running and interacting with the "Evolution of Todo" Phase I console application. These instructions will be fully functional once the application's code is implemented according to the `plan.md`.

## Prerequisites

*   **Python 3.11+**: Ensure you have a compatible Python interpreter installed on your system.
*   **Console/Terminal Access**: You will need access to a command-line interface (e.g., PowerShell on Windows, Terminal on macOS/Linux).

## 1. Get the Application Code (Conceptual)

*(Once the application code is available, you would typically clone a repository or download the source files.)*

```bash
# Example: If hosted in a git repository
# git clone <repository-url>
# cd evolution-of-todo-phase1
```

## 2. Run the Application

Navigate to the directory containing the main application script (e.g., `src/main.py` or similar).

```bash
# Example:
# cd src/
python main.py
```

Upon successful execution, the application should launch, presenting you with a main menu.

## 3. Interact with the Application

The application will be menu-driven, guiding you through available actions.

### Main Menu (Conceptual Example)

```
--- Todo Application Menu ---
1. Add a new task
2. View all tasks
3. Update an existing task
4. Delete a task
5. Mark task as complete/incomplete
6. Exit
-----------------------------
Enter your choice: _
```

### Common Interactions:

*   **Adding a Task**:
    1.  Select option `1` from the main menu.
    2.  You will be prompted to enter a description for the new task.
    3.  The task will be added, and its unique ID will be displayed (or you can view it via the "View all tasks" option).
*   **Viewing Tasks**:
    1.  Select option `2` from the main menu.
    2.  The application will display a list of all current tasks, including their ID, description, and completion status.
*   **Updating a Task**:
    1.  Select option `3` from the main menu.
    2.  You will be prompted to enter the ID of the task to update.
    3.  If the task exists, you will be prompted to enter a new description.
*   **Deleting a Task**:
    1.  Select option `4` from the main menu.
    2.  You will be prompted to enter the ID of the task to delete.
*   **Marking Task Complete/Incomplete**:
    1.  Select option `5` from the main menu.
    2.  You will be prompted to enter the ID of the task to modify.
    3.  The application will toggle its completion status.
*   **Exiting the Application**:
    1.  Select option `6` from the main menu.
    2.  The application will terminate, and all in-memory tasks will be lost (as per the specification).

## Troubleshooting

*   **"Command 'python' not found"**: Ensure Python is installed and added to your system's PATH environment variable.
*   **Invalid Input**: The application will provide feedback for invalid menu choices or task IDs. Follow the prompts carefully.
*   **Tasks Disappear**: Remember that tasks are stored only in memory for Phase I. They will be lost when the application closes.