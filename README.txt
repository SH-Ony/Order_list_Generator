PIZZA ORDER LIST — VERSION 1.2

WHAT CHANGED
------------
- Manage Products is collapsed by default to keep the daily screen clean.
- Saved orders now have only Copy, Edit, and Delete actions.
- Edit loads a saved order as a template; the original stays unchanged.
- Removed Update Saved Order, Save as New, and Duplicate controls.
- Order Done is now the single final action: it saves once, clears selections,
  resets the date, and prepares the next order.
- Added an in-app update detector with Update Now and Later controls.
- The footer version is controlled by one APP_VERSION constant in app.js.

DATA SAFETY
-----------
This release intentionally keeps the existing localStorage keys used by v1.1.
Saved orders, edited products, custom products, favorites, and the current draft
remain on the same device and browser after updating.

UPLOAD TO GITHUB
----------------
1. Extract pizza_order_app_v1_2.zip.
2. Open the extracted folder.
3. Upload all files inside it to the root of the GitHub repository.
4. Commit with: Release v1.2
5. Wait for GitHub Pages to deploy.

FIRST UPDATE FROM v1.1
----------------------
The old v1.1 service worker may still serve cached files on a phone. After the
GitHub deployment, open the website in Chrome, refresh once, fully close the
installed app, and reopen it. From v1.2 onward, future releases can show the
new in-app update notification.

VERSIONING
----------
v1.x remains the offline/local-storage application.
v2.0 is reserved for the future database-backed, multi-user synchronized app.
