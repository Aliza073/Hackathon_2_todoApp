# Data Model: Phase II - Full-Stack Web Todo App

## Entities

### User
- **ID**: UUID (Primary Key, handled by Better Auth)
- **Email**: String (Unique, Indexed)
- **HashedPassword**: String (Handled by Better Auth)
- **CreatedAt**: DateTime

### Todo
- **ID**: UUID (Primary Key)
- **Description**: String (Max 500 characters, Not Null)
- **IsComplete**: Boolean (Default: False)
- **UserID**: UUID (Foreign Key to User.ID, Not Null)
- **CreatedAt**: DateTime
- **UpdatedAt**: DateTime

## Relationships
- **User (1) ↔ Todo (N)**: One user can have many todos. Each todo belongs to exactly one user.

## Validation Rules
- **Todo Description**: MUST NOT be empty. MUST NOT exceed 500 chars.
- **Ownership**: Every operation on a Todo MUST verify `UserID` against the authenticated session user.
