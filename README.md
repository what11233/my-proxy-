# My Proxy - Web Unblocker

A simple Node.js web proxy to unblock websites by serving them through an iframe. Built for educational purposes.

## Features
- Proxies websites to bypass restrictions
- Rewrites URLs in HTML to maintain navigation
- Removes security headers that block iframes
- Dark-themed UI

## Setup and Run Locally

1. **Clone the repository:**
   ```bash
   git clone https://github.com/what11233/my-proxy-.git
   cd my-proxy-
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Run the server:**
   ```bash
   node server.js
   ```

4. **Open in browser:**
   Go to `http://localhost:3000`

## Deploy to Render (Free Hosting)

1. **Sign up for Render:** Go to [render.com](https://render.com) and create an account.

2. **Connect GitHub:** In Render dashboard, click "New" > "Web Service" > "Connect GitHub".

3. **Select Repository:** Choose `my-proxy-` from your GitHub repos.

4. **Configure Build:**
   - **Name:** my-proxy-unblocker (or any name)
   - **Runtime:** Node
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
   - **Instance Type:** Free

5. **Deploy:** Click "Create Web Service". It will build and deploy automatically.

6. **Access Your Site:** Once live, Render gives you a URL like `https://my-proxy-unblocker.onrender.com`. This stays online 24/7 for free (with occasional sleep after inactivity).

## How It Works
- Enter a URL in the input field.
- The server fetches the target site and rewrites all links to go through the proxy.
- The site loads in an iframe, bypassing some restrictions.
- Note: Modern sites with CSP or complex JS may not work fully.

## Disclaimer
For educational use only. Respect terms of service and laws.

## Technologies
- Node.js
- Express
- Axios
- CORS