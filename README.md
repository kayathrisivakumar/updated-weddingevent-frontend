# WeddingWise App

WeddingWise is a full-stack event management platform designed for wedding planners, vendors, and admins. It features **role-based architecture**, dynamic data handling, budget management, filters, and payment gateway integration.

---

## Features

### Role-Based Architecture

- **Planner:** Can create and manage events, assign vendors, and track event progress.
- **Vendor:** Can view assigned events, update event status (accept/decline/complete), and manage their profile.
- **Admin:** Can manage all users and events, add/edit/delete users, and view all events created by planners.

Each role sees different pages and functionalities based on their permissions.

---

### Dynamic Data

- All user, event, and vendor data is stored in MongoDB and fetched dynamically.
- Data updates in real-time after actions like adding, editing, or completing events.
- Vendors and planners are linked to events using unique user IDs for robust data relationships.

---

### Pages for Each Role

- **Planner Dashboard:** Create events, assign vendors, view and manage your events.
- **Vendor Dashboard:** View assigned events, mark events as completed, update profile.
- **Admin Dashboard:** Manage users (add/edit/delete), view all events, filter events by planner.

---

### Budget Management

- Each event includes a budget field.
- Planners can set and update budgets for events.
- Vendors can view event budgets and manage payment info.

---

### Filters

- Vendors can be filtered by service, location, and budget.
- Events can be sorted and filtered by status, planner, or vendor.
- Dynamic dropdowns and search fields make it easy to find relevant data.

---

### Payment Gateway Integration

- Razorpay integration for vendor payments (test mode supported).
- Planners and admins can initiate payments to vendors.
- Payment status is tracked and updated in the database; UI reflects paid/unpaid status.

---

## Getting Started

1. **Install dependencies:**
   ```bash
   npm install
   cd backend
   npm install
   ```

2. **Start the backend server:**
   ```bash
   cd backend
   npm start
   ```

3. **Start the frontend:**
   ```bash
   npm start
   ```

4. **Access the app:**
   - Frontend: [http://localhost:3000](http://localhost:3000)
   - Backend API: [https://wedding-event-backend-2.onrender.com](https://wedding-event-backend-2.onrender.com)

---

## Tech Stack

- **Frontend:** React, React Bootstrap, Axios
- **Backend:** Node.js, Express, MongoDB, Mongoose
- **Authentication:** JWT-based, role-based access control
- **Payment:** Razorpay (test mode)

---

## Usage Notes

- **Role-based login:** Use different credentials for planner, vendor, and admin to see respective dashboards.
- **Event creation:** Only planners and admins can create events.
- **Vendor assignment:** Events can be assigned to vendors by planners/admins.
- **Payment:** Use test cards for Razorpay payments.

---

## Customization

- Update roles and permissions in the backend as needed.
- Add more filters or event fields by updating the schema and UI.
- Switch payment gateway by updating the payment integration logic.

---

**Enjoy managing your wedding events with WeddingWise!**