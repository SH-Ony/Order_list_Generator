PIZZA ORDER LIST — VERSION 1

FASTEST TEST
1. Extract the ZIP.
2. Open inventory_order_app_standalone.html in Chrome.
3. Select products and press Copy list.

ANDROID INSTALL
Host the PWA folder on an HTTPS static host such as GitHub Pages or Netlify. Open it in Chrome, then choose Add to Home screen / Install app. It works offline after the first load.

LOCAL TEST
Run: python -m http.server 8000
Open: http://localhost:8000

NOTES
- Saved orders and custom products stay in browser localStorage.
- Clearing browser/site data removes saved orders.
- Version 1 has no cloud sync.
- Default location is Lyngby.
- Units use “canteen”, not “carton”.
