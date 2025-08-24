# SPENDWISE 

A modern, beautiful, and fully-featured expense tracker application built with React and Vite. This application allows users to monitor their income and expenses, set spending limits, and manage their financial transactions with ease. All data is saved in the browser's local storage, ensuring that your information persists between sessions.

---

## Features

- **Intuitive Transaction Entry:** Easily add income or expenses with a clean, user-friendly form.
- **Full CRUD Functionality:** Create, Read, Update, and Delete transactions.
- **Persistent Data:** All transactions and settings are saved to the browser's local storage, so your data is never lost on refresh.
- **Set Spending Limits:** Define a monthly spending limit and track your progress with a visual progress bar.
- **Edit Transactions:** Made a mistake? Easily edit the description, amount, or category of any transaction.
- **Clear & Beautiful UI:** A modern, attractive interface with a light, glassmorphism-inspired design.
- **Responsive Design:** Looks and works great on all devices, from mobile phones to desktops.
- **Data Reset:** Option to clear all stored data and start fresh.

---

## Tech Stack

- **Frontend:** React (with Hooks)
- **Build Tool:** Vite
- **Icons:** Lucide React
- **Styling:** CSS-in-JS (No external CSS libraries)

---

## Getting Started

Follow these instructions to get a copy of the project up and running on your local machine for development and testing purposes.

### Prerequisites

- Node.js (version 16 or higher recommended)
- npm (comes with Node.js)

### Installation

1. **Clone the repository (or download the source code):**
    ```bash
    git clone https://github.com/loknath04/spendwise.git
    ```
2. **Navigate to the project directory:**
    ```bash
    cd expense-tracker
    ```
3. **Install NPM packages:**
    ```bash
    npm install
    ```
4. **Run the development server:**
    ```bash
    npm run dev
    ```
    The application will now be running on [http://localhost:5173](http://localhost:5173) (or the next available port).

---

## How to Use

### Add a Transaction

1. Select "Expense" or "Income".
2. Fill in the description and amount.
3. If it's an expense, select a category.
4. Click "Add Transaction".

### Set a Spending Limit

1. Click the settings (gear) icon in the "Spending Limit" card.
2. Enter your desired monthly limit and click "Save Limit".

### Edit or Delete a Transaction

1. Hover over any transaction in the "History" list.
2. Click the pencil icon to edit or the trash icon to delete.

### Clear All Data

- Click the "Clear All Data" link in the footer and confirm the action.
