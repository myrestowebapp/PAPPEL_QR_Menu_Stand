PAPPEL QR Menu Stand (JSON-Driven A5 Poster)

1. Edit `stand-config.json` with the restaurant details:
   - restaurantName: Restaurant display name
   - restaurantLocation: Address / city
   - restaurantPhone: Contact phone number
   - fssaiNumber: FSSAI licence number
   - menuUrl: Full menu URL for the QR code (https://...)
   - restaurantLogo: Path or URL to the restaurant logo image
   - qrColor: Hex color for QR code & center icon (default "#2a0d06")
   - scanText: Banner text above QR (default "SCAN ME FOR MENU")

2. Serve the folder over HTTP (or open on your platform) so `index.html` loads `stand-config.json` automatically.
3. Print to A5 portrait (`Ctrl+P` / `Cmd+P`) with Scale 100% and Background graphics enabled.
