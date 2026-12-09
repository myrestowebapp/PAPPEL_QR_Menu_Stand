PAPPEL QR Menu Stand (JSON-Driven Multi-Table A5 Posters)

1. Edit `stand-config.json`:
   Common restaurant fields (shown on every stand):
   - restaurantName: Restaurant display name
   - restaurantLocation: Address / city
   - restaurantPhone: Contact phone number
   - fssaiNumber: FSSAI licence number
   - menuUrl: Fallback menu URL if a table doesn't specify one
   - restaurantLogo: Path or URL to the restaurant logo image
   - qrColor: Hex color for QR code & center icon (default "#2a0d06")
   - scanText: Banner text above QR (default "SCAN ME FOR MENU")

   `tables` array (one A5 stand is generated per entry):
   - diningArea: Dining area / floor name (e.g. "AC Dining")
   - tableName: Table name or number (e.g. "Table 01")
   - capacity: Seating / chair capacity (e.g. 4 -> displays "4 Seats")
   - menuUrl: Table-specific QR URL

2. Serve the folder over HTTP (or open on your platform) so `index.html` loads `stand-config.json`.
3. Print to A5 portrait (`Ctrl+P` / `Cmd+P`) with Scale 100% and Background graphics enabled; each table prints on its own A5 page.
