# PAPPEL QR Menu Stand (A5 Print-Ready)

A clean, JSON-driven A5 (`148mm × 210mm`) QR Menu Stand template for **Pappel** and **myResto Today / iXPOS**.

## Sample Preview

![PAPPEL QR Menu Stand Preview](assets/stand-preview.jpg)

---

## Included Stand Elements

1. **Platform Branding (Top)**: **Pappel** logo (`assets/pappel-logo.png`).
2. **Restaurant Logo**: Transparent logo area (`92mm × 28mm`) supporting any logo shape (wide, oval, square, or round) without borders.
3. **Restaurant Name**: Large, high-contrast heading (`restaurantName`).
4. **Address / Location**: Restaurant location or city (`restaurantLocation`).
5. **Phone Number(s) — Multiple Numbers Supported**:
   - Supports a single number or **multiple/two phone numbers** (`restaurantPhone`).
   - Can be provided as a string (`"+91 9747650176, +91 9876543210"`) or an array (`["+91 9747650176", "+91 9876543210"]`).
6. **FSSAI Licence Number**: Displayed as `FSSAI Lic. No.: ...` (`fssaiNumber`).
7. **Call-to-Action Banner**: Editable via `scanText` (defaults to **`SCAN ME FOR MENU`**).
8. **QR Code**: Generated per table from `menuUrl` with the Pappel center icon in matching dark coffee (`#2a0d06`, customizable via `qrColor`).
9. **Table Info Badge**: Displays **Dining Area**, **Table Name/Number**, and **Chair Capacity (Seats)** (e.g., `AC Dining · Table 01 · 6 Seats`).
10. **Footer Branding**: **myResto Today** brand logo (`assets/myresto-logo.svg`) and **Powered by iXPOS** on a dark coffee-brown curved footer with a subtle food-culture background pattern.

---

## Configuration (`stand-config.json` / `stand-config.js`)

- Use `stand-config.json` when serving over HTTP / on your platform.
- Use `stand-config.js` (`window.STAND_CONFIG`) when opening `index.html` directly from your local folder (`file:///`).

```json
{
  "restaurantName": "Cafein Erattupetta",
  "restaurantLocation": "Nadackal / Erattupetta / Kottayam",
  "restaurantPhone": ["+91 9747650176", "+91 9876543210"],
  "fssaiNumber": "74741234852146",
  "restaurantLogo": "assets/logos/cafein.png",
  "qrColor": "#2a0d06",
  "scanText": "SCAN ME FOR MENU",
  "tables": [
    {
      "diningArea": "AC Dining",
      "tableName": "Table 01",
      "capacity": 6,
      "menuUrl": "https://pappel.myrestotoday.com/?table=1"
    }
  ]
}
```

## Printing (A5)

- Open `index.html` in Chrome/Edge and press `Ctrl+P` (`Cmd+P` on Mac).
- Choose **Paper size: A5**, **Orientation: Portrait**, **Scale: 100%**, and enable **Background graphics**.
- Each entry in `tables` automatically prints on its own A5 page.
