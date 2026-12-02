require('dotenv').config();
const axios = require('axios');

async function createProduct() {
    try {
        const response = await axios.post(
            `https://api.hubapi.com/crm/v3/objects/${process.env.HUBSPOT_OBJECT_TYPE_ID}`,
            {
                properties: {
                    name: 'Canvas Tote Bag',
                    sku: 'DEMO-001',
                    brand: 'Debco'
                }
            },
            {
                headers: {
                    Authorization: `Bearer ${process.env.HUBSPOT_ACCESS_TOKEN}`,
                    'Content-Type': 'application/json'
                }
            }
        );

        console.log('Product created successfully!');
        console.log('Record ID:', response.data.id);
        console.log(response.data.properties);

    } catch (error) {
        console.error(error.response?.data || error.message);
    }
}

createProduct();