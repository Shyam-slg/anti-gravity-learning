# NTPC Canteen Co-operative System
## User & Operations Help Manual

Welcome to the **NTPC Canteen Co-operative System Portal**. This portal is designed to digitize and streamline food ordering, kitchen management, township delivery dispatch, regional oversight, and canteen analytics across various NTPC plant sites.

This manual explains how to log into the portal, navigate the interface, and use the system features based on your authorized role.

---

## Table of Contents
1. [Portal Overview & Login](#1-portal-overview--login)
2. [Role-Wise User Guides](#2-role-wise-user-guides)
   - [Director General (Super Admin)](#director-general-super-admin)
   - [Regional Director (Location Admin)](#regional-director-location-admin)
   - [Canteen Manager (Kitchen / KDS)](#canteen-manager-kitchen--kds)
   - [Township Employee (Customer Canteen)](#township-employee-customer-canteen)
   - [Township Messenger (Delivery Rider)](#township-messenger-delivery-rider)
   - [Canteen Analytics (Admin Dashboard)](#canteen-analytics-admin-dashboard)
3. [Developer Suite & End-to-End Simulation](#3-developer-suite--end-to-end-simulation)
4. [General Guidelines & Troubleshooting](#4-general-guidelines--troubleshooting)

---

## 1. Portal Overview & Login

The NTPC Canteen Portal uses a role-based access control (RBAC) structure. When you open the portal, you will see the **Co-operative Indian Coffee House Network Gateway** (Login Screen).

### How to Log In:
1. **Quick Profiles Selection**: For quick access, the login screen displays authorized quick-login profile cards representing various roles (e.g. Director General, Mr. R. K. Verma, Comrade Aria, Rider Jax, etc.). Simply click a card to immediately log in.
2. **Custom Credentials**: Alternatively, enter your username in the input field (e.g., `employee_aria`, `driver_jax`, `super_admin`) and click **Sign In**.

Once authenticated, your sidebar navigation will customize automatically, showing only the **Authorized Channels** you are permitted to access.

---

## 2. Role-Wise User Guides

### Director General (Super Admin)
**Authorized Role ID**: `super_admin`  
**Primary View**: `Director General Operations`

As a Super Admin, you hold master administrative capabilities across all geographic NTPC sites.

#### Key Features:
* **Register NTPC Plant Sites**: Add new geographic power plants to the co-operative system (e.g., entering "NTPC Ramagundam" or "NTPC Kahalgaon" in the **Register NTPC Plant Site** panel).
* **Create Location Administrators**: Register regional directors to oversee specific plant sites. Provide the admin's name, assign a unique username, and link them to a registered plant site.
* **Registry Overview**: Monitor registered location directors and view active plant sites along with their administrator counts.

---

### Regional Director (Location Admin)
**Authorized Role ID**: `location_admin`  
**Primary View**: `Location Administrator Hub` (named after the assigned plant site)

As a Location Admin, you oversee the canteen infrastructure and employee permissions for your specific NTPC plant site.

#### Key Features:
* **Establish Coffee Houses**: Open new canteen outlets or VIP lounges under your plant site (e.g., "Executive Hostel Canteen", "Plant Stage-I VIP Lounge").
* **Hire Canteen Managers**: Create and register manager profiles (e.g., `canteen_manager_1`) to run specific canteen kitchens.
* **Assign/Link Managers**: Link registered managers to their respective coffee house outlets using the dropdown list in the **Active Canteen Locations** registry.
* **Manage Employee Access Matrix**: Grant or revoke permissions for township employees to browse and place orders at specific canteen outlets. Check the checkbox corresponding to the employee and the canteen outlet to grant immediate access.

---

### Canteen Manager (Kitchen / KDS)
**Authorized Role ID**: `manager`  
**Primary View**: `Canteen Operations Hub`

Canteen Managers run the daily kitchen and inventory operations for their assigned canteen outlet.

#### Key Features:
* **Kitchen Display System (KDS)**:
  * **Incoming Tickets**: Real-time view of orders submitted by employees. Click **Cook** to mark tickets as in-preparation.
  * **Preparing**: Displays orders currently being cooked. Includes a live-updating timer showing how long the ticket has been in progress. When cooked, click **Ready**.
  * **Ready / Dispatch**: Shows orders that are ready at the counter. For table service/pickup, click **Handover** when the customer collects the tray. For township delivery, the order stays here until accepted by an active courier.
* **Menu Setup**:
  * **Add Dish to Menu**: Add new items to the menu by specifying the dish name, meal category (Breakfast, Lunch, Dinner, Beverages), price, and description.
  * **Availability Grid**: Toggle the stock status of any menu item in real-time. If an ingredient runs out, turn the toggle off to hide/disable the item in the Customer view.
* **Rider Registry**: Register and manage the delivery couriers/riders assigned to your specific outlet.

---

### Township Employee (Customer Canteen)
**Authorized Role IDs**: `employee`, `admin`  
**Primary View**: `Customer Canteen`

Employees use the portal to place dine-in orders or request food delivery to their residential quarters.

#### Key Features:
* **Simulated Clock Controls**: NTPC canteens serve menu items based on the time of day. Use the **Simulated Township Hour** slider at the top of the screen to change the simulated hour.
  * *Breakfast items* (e.g., Dosa, Idli) are available from **07:00 AM - 11:30 AM**.
  * *Lunch thalis* are available from **12:00 PM - 03:30 PM**.
  * *Dinner thalis* are available from **07:00 PM - 10:30 PM**.
  * *Beverages* are served all day (**07:00 AM - 10:30 PM**).
* **Browse & Order**:
  * Select your preferred outlet from the **Outlet** dropdown (only canteens authorized to you by the Location Admin will appear).
  * Filter menu categories (Breakfast, Lunch, Dinner, Beverages) or check **Show Today's Available Items Only** to auto-hide items outside current simulated hours.
  * Click **Quick Add** or **Customize & Add** (e.g., choose sambar and chutney preferences for Masala Dosa).
* **Tray & Checkout**:
  * Open the **Canteen Tray** drawer.
  * Select your service type: **Table Service** (enter your table number) or **Quarter Delivery** (select a bookmarked quarter or input a new block number).
  * Confirm contact info and place your order.
* **Live Order Stepper**: Track your active order in real-time through the visual stepper: *Submitted ➔ Preparing ➔ Ready ➔ Out for Delivery ➔ Completed*.
* **Profile Settings**: Click the settings gear icon to edit your name, contact phone, or manage your saved township residential quarters bookmarks.

---

### Township Messenger (Delivery Rider)
**Authorized Role ID**: `delivery`  
**Primary View**: `Township Messenger Portal`

Delivery riders coordinate the transport of hot meals from the canteen kitchen to employee quarters on their bicycles.

#### Key Features:
* **Pending Deliveries**: See orders marked as "Ready" for delivery at your assigned canteen outlet.
* **Accept Cargo**: Click **Accept Cargo** (or **Pedal Out** in the navigation panel) to change the order status to "Out for Delivery" and initiate transit.
* **Township Navigator**: View key delivery logistics including the resident's name, phone extension, quarter destination, and total amount due.
* **Interactive Logistics Map**: The map plots a live bicycle route from the Sector Canteen to the Quarters. While in transit, a bicycle icon moves along the route dynamically.
* **Confirm Handover**: Once you reach the quarter, click **Confirm Delivery** or **Handover** to finalize the order.

---

### Canteen Analytics (Admin Dashboard)
**Authorized Role ID**: `admin`  
**Primary View**: `Canteen Analytics`

The Analytics view provides complete operational insight into revenue and sales trends across the canteen network.

#### Key Features:
* **Financial Metrics**: Track key metrics in real-time, including Total Revenue, Average Order Value, Total Sales Count, and the most popular dish.
* **Revenue Operations Timeline**: A bar chart plotting historical daily revenue trends.
* **Category Revenue Mix**: An interactive donut chart displaying the breakdown of sales by category (Hot Brews, Cold Brews, Pastries, Savory).
* **Order History Ledger**: A complete historic register. You can search by order ID, customer name, or item name, filter by channel (Table Service vs. Quarter Delivery), and navigate page-by-page.

---

## 3. Developer Suite & End-to-End Simulation

The portal features a **Developer Suite** at the bottom of the sidebar navigation. Clicking **Split-Screen (All 6)** splits the portal into a 6-quadrant grid displaying all roles simultaneously.

This allows developers or trainers to run a complete end-to-end canteen flow in one window:
1. As **Customer**, place an order for Quarter Delivery.
2. As **Kitchen Manager**, view the order on KDS, click **Cook**, and then click **Ready**.
3. As **Delivery Rider**, accept the cargo, track the bicycle on the **Township Navigator** map, and click **Confirm Delivery**.
4. As **Admin**, watch the total revenue and daily charts update in real-time.
5. As **Super Admin** or **Location Admin**, test creating new sites, outlets, or editing permissions instantly.

---

## 4. General Guidelines & Troubleshooting

* **Item Unavailable/Disabled**: If a menu item is grayed out and cannot be added to the tray, verify the **Simulated Township Hour** at the top of the portal. The item might be restricted to breakfast, lunch, or dinner hours.
* **Canteen Selector is Missing**: If you cannot see other canteens, you may have only been authorized for a single canteen by the Location Admin. Contact your Regional Director to update your permissions.
* **Data Persistence**: The portal uses browser local storage. Clearing your browser cookies or cache will reset the location, user database, menu additions, and order histories to their seed defaults.
* **Audio Alerts**: A chime will sound automatically when a new customer order is submitted, alert managers, or when status updates complete. Make sure your browser volume is enabled to receive these sound notifications.
