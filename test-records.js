require('dotenv').config();
const axios = require('axios');

async function getProducts() {
    try {
        const response = await axios.get(
            `https://api.hubapi.com/crm/v3/objects/${process.env.HUBSPOT_OBJECT_TYPE_ID}`,
            {
                headers: {
                    Authorization: `Bearer ${process.env.HUBSPOT_ACCESS_TOKEN}`
                },
                params: {
                    properties: 'name,sku,brand',
                    limit: 100
                }
            }
        );

        console.log('Records retrieved:', response.data.results.length);
        console.table(response.data.results.map(record => ({
            id: record.id,
            ...record.properties
        })));

    } catch (error) {
        console.error(error.response?.data || error.message);
    }
}

getProducts();