const { v4: uuidv4 } = require('uuid');

// In-memory storage (Netlify environment)
let giftDatabase = {};

// Handle create gift request
async function handleCreateGift(body) {
    try {
        const { from, to, message } = JSON.parse(body);
        const giftId = uuidv4().substring(0, 8);
        
        giftDatabase[giftId] = { from, to, message };
        
        return {
            statusCode: 200,
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ gift_id: giftId })
        };
    } catch (error) {
        return {
            statusCode: 500,
            body: JSON.stringify({ error: 'Failed to create gift' })
        };
    }
}

// Handle get gift request
async function handleGetGift(giftId) {
    try {
        const gift = giftDatabase[giftId];
        
        if (gift) {
            return {
                statusCode: 200,
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(gift)
            };
        } else {
            return {
                statusCode: 404,
                body: JSON.stringify({ error: 'Gift not found' })
            };
        }
    } catch (error) {
        return {
            statusCode: 500,
            body: JSON.stringify({ error: 'Failed to fetch gift' })
        };
    }
}

exports.handler = async (event) => {
    const { httpMethod, path, body } = event;
    
    // Enable CORS
    const headers = {
        'Content-Type': 'application/json',
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
        'Access-Control-Allow-Headers': 'Content-Type'
    };
    
    // Handle CORS preflight
    if (httpMethod === 'OPTIONS') {
        return { statusCode: 200, headers };
    }
    
    // Parse path
    const segments = path.split('/').filter(Boolean);
    
    // POST /api/create-gift
    if (httpMethod === 'POST' && segments[segments.length - 1] === 'create-gift') {
        const result = await handleCreateGift(body);
        result.headers = headers;
        return result;
    }
    
    // GET /api/gift/{giftId}
    if (httpMethod === 'GET' && segments[segments.length - 2] === 'gift') {
        const giftId = segments[segments.length - 1];
        const result = await handleGetGift(giftId);
        result.headers = headers;
        return result;
    }
    
    return {
        statusCode: 404,
        headers,
        body: JSON.stringify({ error: 'Not found' })
    };
};
