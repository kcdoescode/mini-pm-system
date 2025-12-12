# 🚀 MiniPM - Multi-Tenant Project Management System

A Full-Stack Project Management tool built with **Django (GraphQL)** and **React (TypeScript)**. 
Designed with strict data isolation (Multi-tenancy) and Optimistic UI updates.

## ✨ Features
* **🏢 Multi-Tenancy:** Data is strictly isolated by Organization ID (Slug).
* **⚡ Real-time Feel:** Optimistic UI updates for Task movements.
* **📊 Kanban Board:** Drag-free status management for tasks.
* **💬 Comments:** Task discussion system.
* **🛡️ Security:** API-level filtering based on Header Context.

## 🛠️ Tech Stack
* **Backend:** Django 5, Graphene (GraphQL), PostgreSQL
* **Frontend:** React 18, TypeScript, Apollo Client, TailwindCSS
* **Tools:** Vite, Docker ready

Features: Optimistic UI, Modal Forms, Responsive Design

## ✨ Key Features

🏢 Multi-Tenancy: * Data is strictly isolated. Users from "Acme Corp" cannot see data from "Tesla".

Implemented via a custom X-Org-Slug header sent with every GraphQL request.

⚡ Optimistic UI: * Task status updates (moving from TODO to DONE) happen instantly on the UI before the server responds.

📊 Kanban & Lists: * Visual board for managing task lifecycles.

💬 Comments System: * Interactive modal for adding and viewing task comments.

## 🚀 Setup Instructions

Prerequisites

Python 3.10+

Node.js 18+

PostgreSQL

## 1A. Database Setup

Ensure PostgreSQL is running and you have a database/user ready.

Default settings used: User: postgres, Password: admin123.

(You can change these in backend/config/settings.py)

## 2B. Backend Setup

Open a terminal in the root folder:

# 1. Navigate to backend
cd backend

# 2. Create virtual environment
python -m venv venv

# 3. Activate (Windows)
.\venv\Scripts\activate
# OR Activate (Mac/Linux)
# source venv/bin/activate

# 4. Install dependencies
pip install -r requirements.txt

# 5. Run Migrations
python manage.py makemigrations
python manage.py migrate

# 6. Start Server
python manage.py runserver 0.0.0.0:8000


## 3C. Frontend Setup

Open a new terminal:

# 1. Navigate to frontend
cd frontend

# 2. Install dependencies
npm install

# 3. Start React
npm run dev


## 4D. How to Use

Open http://localhost:5173.

Login Screen: Enter an Organization Slug (e.g., acme).

Note: This acts as your secure workspace ID.

Dashboard: Create a Project.

Board: Click "View Board" to add Tasks and Comments.

## 🧪 Running Tests

The backend includes test coverage for the Multi-tenancy security logic.

cd backend
python manage.py test


## 📝 Technical Summary & Trade-offs

Architecture Decisions

GraphQL over REST: Chose GraphQL to prevent over-fetching. The Dashboard needs simple data (Name/Status), while the Board needs complex nested data (Tasks -> Comments). GraphQL handles both efficiently with one endpoint.

Header-Based Multi-tenancy: Instead of putting the organization ID in every URL (e.g., /acme/projects), I used a global Header (X-Org-Slug). This keeps the Frontend URLs clean and allows Apollo Client to handle security globally in apollo.ts.

Trade-offs

Authentication: To focus on the unique business logic (Project Management), I implemented a "Token/Slug" based login instead of a full JWT/Password system. In a production app, this would be replaced with OAuth or Django Auth.

Optimistic UI: Implemented for "Moving Tasks" to make the app feel native. Trade-off: Requires careful cache management in Apollo to ensure the UI doesn't drift from the server state on errors.

Future Improvements

WebSockets: Real-time updates so User A sees User B's comments instantly (using Django Channels).

Drag and Drop: Replace the "Move" buttons with react-beautiful-dnd for better UX.

Author: Khushi Chauhan
