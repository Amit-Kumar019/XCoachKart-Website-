# XCoachKart Landing Page & Lead Capture

XCoachKart is a premium, high-converting responsive landing page designed to capture leads and book luxury home fitness training sessions for working professionals in the Delhi NCR region (Delhi, Gurugram, Noida, Ghaziabad, Faridabad).

---

## 🚀 Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Runtime & UI**: React 19 & TypeScript
- **Styling**: Tailwind CSS v4 (with custom typography & animations)
- **Integration**: Bigin by Zoho (CRM Pipeline) & WhatsApp Business Integration

---

## 🛠️ Main Features

1. **High-Converting Landing Page**: Premium, aesthetic layout built with custom sections (Header, Features, Booking Form, Testimonials).
2. **Interactive Lead Booking Form**:
   - Field-level validation (e.g., real-time validation of 10-digit Indian phone numbers starting with 6-9).
   - Dynamic, animated success modal with custom progress bar loader.
3. **Bigin by Zoho CRM Integration**:
   - Secure server-side endpoint (`/api/booking`) proxies form submission data to Bigin.
   - Prevents exposing CRM webhook endpoints to the browser.
   - Bypasses CORS limitations through server-to-server forwarding.
4. **Instant WhatsApp Integration**:
   - Auto-triggers WhatsApp redirect with a pre-filled, formatted message once details are securely logged to the CRM, streamlining demo coordination.

---

## 📂 Project Structure

```
├── .env.local                  # Local environment configuration
├── AGENTS.md                   # System rules for AI coding assistants
├── CLAUDE.md                   # Entrypoint instructions for AI tools
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   └── booking/
│   │   │       └── route.ts    # Server-side API endpoint for CRM forwarding
│   │   ├── layout.tsx          # Main layout configuration
│   │   ├── page.tsx            # Main landing page template
│   │   └── globals.css         # Global Tailwind & Custom Styles
│   └── components/
│       ├── BookingForm.tsx     # Form component with validation & WhatsApp redirection
│       ├── FloatingWhatsApp.tsx# Sticky CTA button for instant chat
│       ├── Header.tsx          # Navigation and hero branding
│       └── Testimonials.tsx    # Customer reviews section
```

---

## ⚙️ Environment Variables

Create or update a `.env.local` file in the root directory:

```env
# Server-side (recommended): Keeps your endpoint secure from the browser
BIGIN_WEBHOOK_URL="https://your-bigin-crm-webhook-endpoint"

# Client-side (optional): Fallback direct action URL
NEXT_PUBLIC_BIGIN_FORM_URL="https://your-bigin-public-form-endpoint"
```

### CRM Parameter Mappings
The application maps the form field inputs to standard Bigin lead parameters:

| Front-end Field | Bigin Parameter Name | Description |
| :--- | :--- | :--- |
| `fullName` | `Contact Name` | Customer's full name |
| `phoneNumber` | `Phone` | Validate 10-digit phone |
| `locationArea` | `City` & `Address` | Location area in Delhi NCR |
| `fitnessGoal` | `Fitness Goal` | Custom dropdown field selection |
| - | `submittedAt` | ISO submission timestamp |

---

## 🏃 Getting Started

### 1. Install Dependencies
```bash
npm install
```

### 2. Start the Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

### 3. Production Build & Linting
```bash
# Run ESLint validation
npm run lint

# Build production bundle
npm run build

# Start production server
npm run start
```

---

## 💡 Lead Flow Lifecycle

1. **User Fills Form**: Client checks fields $\rightarrow$ shows errors if details are invalid.
2. **Backend Submission**: On click, form sends payload to `/api/booking`.
3. **CRM Handoff**: Server route catches request $\rightarrow$ posts to `BIGIN_WEBHOOK_URL` securely.
4. **Instant Action**: Success modal opens $\rightarrow$ redirects user to WhatsApp with pre-filled details to instantly schedule the ₹299 Demo Session.
