# ShadowTrack API Documentation

Base URL: `http://localhost:3000/api`

## Authentication (`/auth`)

### 1. Register User
- **Endpoint**: `POST /auth/register`
- **Body**:
  ```json
  {
    "name": "John Doe",
    "email": "john@college.edu",
    "password": "Password@123",
    "role": "Student",
    "studentId": "USN001",
    "year": 3,
    "department": "CSE",
    "phone": "9876543210"
  }
  ```
- **Description**: Registers a new Student or Staff.

### 2. Login User
- **Endpoint**: `POST /auth/login`
- **Body**:
  ```json
  {
    "email": "john@college.edu",
    "password": "Password@123",
    "role": "Student"
  }
  ```
- **Returns**: `token`, `user`, `redirectUrl`

### 3. Admin Login
- **Endpoint**: `POST /auth/admin-login`
- **Body**:
  ```json
  {
    "email": "admin@shadowtrack.edu",
    "password": "Admin@2024!"
  }
  ```
- **Returns**: Admin `token`, `user`, `redirectUrl`

---

## Items (`/items`, `/lost`, `/found`)
*Note: All endpoints require `Authorization: Bearer <token>`.*

### 4. Report Item (Lost or Found)
- **Endpoint**: `POST /items` (or `POST /lost/create`, `POST /found/create`)
- **Body**:
  ```json
  {
    "type": "lost",
    "itemName": "Blue Wallet",
    "category": "Accessories",
    "description": "Leather wallet",
    "location": "Library",
    "date": "2024-05-20",
    "imageUrl": "https://example.com/image.jpg"
  }
  ```
- **Description**: Creates a report and triggers AI matching.

### 5. Fetch Items
- **Endpoint**: `GET /items` (or `GET /lost`, `GET /found`)
- **Query Params**: `type`, `category`, `status`, `search`, `sort`
- **Returns**: Array of populated items.

### 6. Update/Edit Item
- **Endpoint**: `PUT /items/:id`
- **Body**: Editable fields (e.g., `itemName`, `description`).

### 7. Delete Item
- **Endpoint**: `DELETE /items/:id`

---

## Matches (`/match`)

### 8. Get Item Matches
- **Endpoint**: `GET /match/results/:id`
- **Returns**: Top 5 AI/Text similarity matches for the given item ID.

### 9. Trigger Image Match Manually
- **Endpoint**: `POST /match/image`
- **Body**: `{ "itemId": "..." }`

---

## Claims (`/claim`)

### 10. Create Claim
- **Endpoint**: `POST /claim/create`
- **Body**: `{ "itemId": "...", "reason": "It's my wallet, ID inside", "matchId": "..." }`

### 11. View My Claims
- **Endpoint**: `GET /claim/my`

### 12. Approve/Reject Claim (Admin Only)
- **Endpoints**: `PUT /claim/approve/:id`, `PUT /claim/reject/:id`

---

## Admin (`/admin`)
*Note: Requires Admin Token.*

- `GET /admin/users` — List users
- `DELETE /admin/users/:id` — Delete user
- `GET /admin/reports` — List all reports
- `PUT /admin/report/:id` — Update report status
- `DELETE /admin/report/:id` — Delete report
- `GET /admin/matches` — List all matches
- `GET /admin/claims` — List all claims
- `GET /admin/stats` — Get analytics data
