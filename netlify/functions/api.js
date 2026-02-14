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
    const { httpMethod, queryStringParameters, body } = event;
    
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
    
    // POST request - create gift
    if (httpMethod === 'POST') {
        try {
            const { from, to, message } = JSON.parse(body);
            const giftId = uuidv4().substring(0, 8);
            
            giftDatabase[giftId] = { from, to, message };
            
            return {
                statusCode: 200,
                headers,
                body: JSON.stringify({ gift_id: giftId })
            };
        } catch (error) {
            return {
                statusCode: 500,
                headers,
                body: JSON.stringify({ error: 'Failed to create gift' })
            };
        }
    }
    
    // GET request - fetch gift
    if (httpMethod === 'GET') {
        try {
            const giftId = queryStringParameters?.id;
            
            if (!giftId) {
                return {
                    statusCode: 400,
                    headers,
                    body: JSON.stringify({ error: 'Gift ID required' })
                };
            }
            
            const gift = giftDatabase[giftId];
            
            if (gift) {
                return {
                    statusCode: 200,
                    headers,
                    body: JSON.stringify(gift)
                };
            } else {
                return {
                    statusCode: 404,
                    headers,
                    body: JSON.stringify({ error: 'Gift not found' })
                };
            }
        } catch (error) {
            return {
                statusCode: 500,
                headers,
                body: JSON.stringify({ error: 'Failed to fetch gift' })
            };
        }
    }
    
    return {
        statusCode: 404,
        headers,
        body: JSON.stringify({ error: 'Not found' })
    };
};
