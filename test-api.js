require('dotenv').config();
const axios = require('axios');

async function testConnection() {
    try {
        const response = await axios.get(
            `https://api.hubapi.com/crm/v3/schemas/${process.env.HUBSPOT_OBJECT_TYPE_ID}`,
            {
                headers: {
                    Authorization: `Bearer ${process.env.HUBSPOT_ACCESS_TOKEN}`
                }
            }
        );

        console.log('Connection successful!');
        console.log('Object:', response.data.labels);
        console.log('Object ID:', response.data.objectTypeId);
        console.log('Associations:');
        console.table(response.data.associations);

        console.table(
            response.data.properties.map(p => ({
                label: p.label,
                name: p.name,
                type: p.type
            }))
        );

    } catch (error) {
        console.error(error.response?.data || error.message);
    }
}

testConnection();