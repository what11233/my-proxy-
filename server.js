const express = require('express');
const axios = require('axios');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// Function to rewrite URLs in HTML content
function rewriteUrls(html, targetUrl, proxyBase) {
    return html.replace(/(href|src)=["']([^"']*)["']/g, (match, attr, value) => {
        if (value.startsWith('data:') || value.startsWith('#') || value.startsWith('javascript:')) return match;
        try {
            const absoluteUrl = new URL(value, targetUrl).toString();
            return `${attr}="${proxyBase}?url=${encodeURIComponent(absoluteUrl)}"`;
        } catch (e) {
            return match;
        }
    });
}

app.get('/proxy', async (req, res) => {
    const targetUrl = req.query.url;
    if (!targetUrl) return res.status(400).send('No URL provided');

    try {
        const response = await axios.get(targetUrl, {
            headers: {
                'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
                'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,image/webp,*/*;q=0.8',
                'Accept-Language': 'en-US,en;q=0.9',
            },
            responseType: 'text'
        });

        // Remove security headers that block iframes
        res.removeHeader('X-Frame-Options');
        res.removeHeader('Content-Security-Policy');

        const contentType = response.headers['content-type'] || '';
        if (contentType.includes('text/html')) {
            const proxyBase = `${req.protocol}://${req.get('host')}/proxy`;
            const rewrittenHtml = rewriteUrls(response.data, targetUrl, proxyBase);
            res.setHeader('Content-Type', 'text/html');
            res.send(rewrittenHtml);
        } else {
            res.setHeader('Content-Type', contentType);
            res.send(response.data);
        }
    } catch (error) {
        console.error('Proxy error:', error.message);
        res.status(500).send(`Error fetching site: ${error.message}`);
    }
});

app.listen(PORT, () => {
    console.log(`Proxy server running at http://localhost:${PORT}`);
});