# Week 1 reflection

Answer each question in 1–3 sentences, in your own words.

1. What is the difference between building a UI imperatively (plain DOM code) and declaratively (React)?
   Building a UI imperatively means tell the browser how to create the UI using DOM code. While building a UI declaratively means describe what the UI should look like and React will handles.

2. Why must a component name start with a capital letter?
   Because React can recognize it as a custom React component instead of HTML element.

3. What does a fragment <>...</> do, and why not just use a <div>?
   It allows to group multiple elements without adding extra element to the HTML. Not using <div> because it only need to group elements but not need additional container.

4. Name one benefit of splitting the UI into small components.
   Small components can be reused in different parts of the application.

# Week 6 reflection

1. Explain, step by step, what happens from the moment you click Place order until the new order appears on your Orders page. Name the functions in your own code that run, and say why you never call setOrders yourself.

Place order to OrdersPage: Once an order is written to Firestore, subscribeToMyOrders fires its callback in useMyOrders.js, which calls setOrders(data) and setLoading(false). This causing OrdersPage to re-render with the new order.
I never call setOrders myself because orders comes from useMyOrders(), and inside useMyOrders.js, Firestore's real-time listener pushes updates automatically whenever the query results change.

2. Why is orders a top-level collection, and why does each order copy vendorName and each item’s name and price instead of storing only IDs?

Keeping orders as a top-level collection lets me query across orders cleanly such as query(collection(db, "orders"), where("studentUid", "==", uid)) without nesting under each user/vendor and makes updates or deletes by orderId (changePickupTime, cancelOrder) straightforward.

Copying vendorName and each item's name and price into the order snapshot preserves what was ordered and charged at checkout time even if a vendor later renames items or changes prices and lets OrdersPage.jsx render order details without extra reads.

3. Your personal feature: which Firestore path and fields hold its data, and which line of your code reads it? Paste that line.

For personal feature, I add query and where to filter in the query itself.

Line 1-8 in vendors.js :

import {
collection,
doc,
onSnapshot,
query,
where,
writeBatch,
} from "firebase/firestore";

# Week 7 reflection

1. Copy one rule from your firestore.rules (the order or the menu rule) and explain it line by line: who is allowed, and which condition stops everyone else. (One rule explained)

Menu rules:

match /menu/{itemId} {
allow read: if true;
allow write: if isAdmin() || (signedIn() && vendorOwner(vendorId) == request.auth.uid);
}

match /menu/{itemId} {
— Applies these rules to every menu item document ({itemId}) inside a specific vendor's menu subcollection (/vendors/{vendorId}/menu/{itemId}).

allow read: if true;
— Allows anyone to read and view menu items.

allow write: if isAdmin() || (signedIn() && vendorOwner(vendorId) == request.auth.uid);
— Controls creating, updating and deleting menu items (CRUD):

isAdmin()
— Allows any user whose /users/{uid} document has role == 'admin' to modify any menu item.

||
— Logical OR: the request succeeds if either the admin check or the vendor-owner check passes.

signedIn() && vendorOwner(vendorId) == request.auth.uid
— Allows the vendor owner to modify items only if they are logged in (request.auth != null) and the ownerUid field on the parent /vendors/{vendorId} document matches their request.auth.uid.

Any unauthenticated user, student or another vendor whose UID does not match vendorOwner(vendorId) and who is not an admin, fails both sides of the ||, so Firestore rejects their write with permission-denied

2. For users, vendors, menu and orders: who can read and who can write each one, according to your rules? (table (who reads / who writes))

1)  Collection / Path:
    users/{uid}

Who Can Read:
The user themselves (request.auth.uid == uid) or an admin.

Who Can Write:
Create: The user themselves, only with role == 'student'.

Update: An admin or the user themselves as long as role stays unchanged.

Delete: Admin only.

2.  Collection / Path:
    vendors/{vendorId}

Who Can Read:
Anyone include the signed out if approved == true, otherwise only the vendor owner (ownerUid == request.auth.uid) or an admin.

Who Can Write:
Create: An admin or a signed-in user creating their own vendor (ownerUid == request.auth.uid) with approved == false.

Update: An admin or the vendor owner provided approved and ownerUid are not modified.

Delete: Admin only.

3.  Collection / Path:
    vendors/{vendorId}/menu/{itemId}

Who Can Read:
Anyone.

Who Can Write:
An admin or the signed-in vendor owner whose UID matches the parent vendor's ownerUid.

4.  Collection / Path:
    orders/{orderId}

Who Can Read:
Signed-in student who placed the order (studentUid), the vendor owner (vendorOwnerUid) or an admin.

Who Can Write:
Create: Signed-in student matching studentUid, with status == 'Received' and vendorOwnerUid matching the vendor's actual ownerUid.

Update: Vendor owner only change status or the student while status == 'Received' may only change pickupTime.

Delete: The student who placed the order, only while status == 'Received'.

3. Why is hiding the vendor buttons in React not enough to stop a student changing a menu price? What actually stops it?

Hiding vendor buttons in React only changes what is rendered in the user's browser. It does not protect the database. Because React runs on the client side and the Firebase config (apiKey, projectId) is public in the frontend bundle, a student can open browser DevTools, inspect or modify the JavaScript/state or call the Firestore SDK/REST API directly with updateDoc to send a write request to /vendors/{vendorId}/menu/{itemId}.

Firestore Security Rules running on Google's servers. Every write request is evaluated against "allow write: if isAdmin() || (signedIn() && vendorOwner(vendorId) == request.auth.uid);" using the verified Firebase Auth token (request.auth.uid). Because a student is neither an admin nor the matching vendorOwner(vendorId), the Firestore server rejects the price change before it ever touches the database.

# Week 8 reflection

1. List your tests (at least 3). For each: what it checks, and what bug it would catch.
   1. ProtectedRoute.jsx

   What it checks: Verifies that ProtectedRoute displays a loading indicator while AuthContext is resolving, redirects unauthenticated visitors away from protected pages, blocks users whose role does not match the required role and renders child routes only when the user is signed in with the authorized role.

   Bug it catches: Catches missing or undefined role exposure on AuthContext.
   2. MenuItemCard.jsx

   What it checks: Verifies that MenuItemCard renders the item's name, description and formatted price in RM and disables the "Add to cart" action when the item is sold out or the vendor is closed.

   Bug it catches: Catches broken availability states that would allow students to add sold out items to their cart, formatting errors in price display or missing item fields needed at checkout.
   3. feature.js (Personal Feature: filter by category)

   What it checks: Verifies the personal feature functions across "All" or other categories and expected output structures are returned.

   Bug it catches: Catches invalid or mismatched arguments passed into Firestore where() queries and edge-case failures when switching between "All" and filtered views.

2. Your deployment: the steps you ran, your live URL, and one problem you hit (e.g. 404 on refresh) with its fix.

   Deployment Steps Run:
   1. Built the production bundle locally using npm run build to generate the static dist and verify there were no build or import errors.

   2. Initialized and deployed Firestore security rules so production Firestore enforced the role-based users, vendors, menu and orders rules.

   3. Deployed the frontend bundle to hosting and verified authentication, menu browsing, cart checkout, and vendor dashboard updates on the live site.

   Live URL: (https://campuseats-2415531.web.app/)

   Problem Hit & Fix:

   Problem: Refreshing the browser on client-side routes such as /dashboard returned a 404 Not Found error because the hosting server looked for a physical /dashboard/index.html file instead of letting React Router handle the path.

   Fix: Added a catch-all SPA rewrite rule in firebase.json ("rewrites": [{ "source": "**", "destination": "/index.html" }]) so all routes serve index.html for React Router to resolve.

3. One decision from Weeks 5–8 you would make differently now, and why.

   If I were starting Weeks 5–8 again, I would standardize a single object-based signature for all subscribeTo\* service functions and useSubscription hooks from the beginning. In my implementation, whenever a service function's parameters changed such as adding category to subscribeToMenu(vendorId, category, onData, onError) for the personal feature while MenuManager still called useSubscription(subscribeToMenu, [vendorId]), the onData callback shifted into the category argument and caused runtime Firestore where() errors (Unsupported field value: a function). Passing a single named options object subscribeToMenu({ vendorId, category, onData, onError }) would eliminate positional parameter mismatches and make debugging much faster.
