# Gym Management System

This guide provides specific, step-by-step instructions to set up and run the Gym Management System on your local Windows computer.

## Prerequisites

1.  **Node.js**: You must have Node.js installed.
    *   To check if you have it, open a terminal (Command Prompt or PowerShell) and type: `node -v`
    *   If you see a version number (e.g., `v18.16.0`), you are good.
    *   If not, download and install "LTS" version from [nodejs.org](https://nodejs.org/).

2.  **Git**: (Optional but recommended) to clone the repository.

3.  **MongoDB**: (Optional). You do **NOT** need to install MongoDB to test this project. The system allows you to run with an "In-Memory" database, which means it works instantly without setup (but data is wiped when you close the app).

---

## 🚀 Step 1: Project Setup & Installation

You need to install dependencies in **three** different places because of the project structure. Please follow these exact steps.

### 1.1 Download the Code
If you haven't already:
```powershell
git clone efti74/CUET-Gym-Management-System
cd CUET-Gym-Management-System
```
*(If you downloaded a ZIP, extract it and open the folder in VS Code or Terminal)*

### 1.2 Install Root Dependencies (CRITICAL)
This installs the main libraries like `express` and `mongoose` used by the backend.
```powershell
# In the main project folder (where package.json exists)
npm install
```

### 1.3 Install Backend Specifics
This installs the in-memory database helper.
```powershell
cd backend
npm install
cd ..  
# Returns you to the root folder
```

### 1.4 Install Frontend Dependencies
This installs React, Vite, and styling tools.
```powershell
cd frontend
npm install
cd ..
# Returns you to the root folder
```

---

## ⚙️ Step 2: Configuration

You need to create a simple configuration file for the server.

1.  Navigate to the `backend` folder.
2.  Create a new file named `.env` (just `.env`, no name before the dot).
3.  Open `.env` in Notepad or VS Code and paste this exact content:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/gym-management-system
JWT_SECRET=my_super_secret_secure_key_123
```

*Note: You don't need to change anything here even if you don't have MongoDB installed.*

---

## ▶️ Step 3: Running the Website

You need two separate terminal windows running at the same time: one for the **Server** (Backend) and one for the **Website** (Frontend).

### Terminal 1: Start the Backend Server
1.  Open a new terminal.
2.  Go to the `backend` folder:
    ```powershell
    cd backend
    ```
3.  Start the server:
    ```powershell
    npm run dev
    ```
4.  **Success Indicator**: You should see:
    > `Server is running on port 5000`
    >
    > *and either* `MongoDB Connected` *or* `In-Memory MongoDB Connected...`

### Terminal 2: Start the Frontend Website
1.  Open a **second** terminal window.
2.  Go to the `frontend` folder:
    ```powershell
    cd frontend
    ```
3.  Start the website:
    ```powershell
    npm run dev
    ```
4.  **Success Indicator**: You will see a local URL, usually:
    > `Local: http://localhost:5173/`

---

## 🖥️ Step 4: Using the App

1.  Open your browser (Chrome, Edge, etc.).
2.  Go to: [http://localhost:5173/](http://localhost:5173/)
3.  You will see the Login Screen.

### Login Credentials
The system comes with pre-made accounts (if you just started it). Use these to log in:

| Role | Email | Password |
| :--- | :--- | :--- |
| **Admin** | `admin@cuet.ac.bd` | `admin123` |
| **Male User** | `u2104128@student.cuet.ac.bd` | `user123` |
| **Female User** | `u2104129@student.cuet.ac.bd` | `user123` |

---

## ❓ Troubleshooting

*   **Error: `'nodemon' is not recognized`**:
    *   Stop the server (Ctrl+C).
    *   Run `npm install -g nodemon` to install it globally, OR just use `node server.js` instead of `npm run dev`.

*   **Error: `Cannot find module 'express'`**:
    *   This means you skipped **Step 1.2**. Go back to the root folder (main folder) and run `npm install`.

*   **Website shows "Network Error" or Nothing**:
    *   Make sure Terminal 1 (Backend) is still running and didn't crash. The website needs the backend to work.
