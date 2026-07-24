const axios = require("axios");

async function getCoordinates(location) {
    const url = "https://nominatim.openstreetmap.org/search";

    const response = await axios.get(url, {
        params: {
            q: location,
            format: "json",
            limit: 1
        },
        headers: {
            "User-Agent": "WonderLust"
        }
    });

    return response.data;
}

module.exports = getCoordinates;