const axios = require('axios');
const fs = require('fs');
const FormData = require('form-data');

const PINATA_API_KEY = 'YOUR_PINATA_API_KEY';
const PINATA_SECRET_API_KEY = 'YOUR_PINATA_SECRET_API_KEY';

async function uploadEncryptedFile(encryptedData) {
    // Write encrypted data to a temporary JSON file
    const fileName = 'encrypted_passport.json';
    fs.writeFileSync(fileName, JSON.stringify(encryptedData));

    const url = `https://api.pinata.cloud/pinning/pinFileToIPFS`;
    const formData = new FormData();
    formData.append('file', fs.createReadStream(fileName));

    try {
        const response = await axios.post(url, formData, {
            maxBodyLength: 'Infinity',
            headers: {
                'Content-Type': `multipart/form-data; boundary=${formData._boundary}`,
                pinata_api_key: PINATA_API_KEY,
                pinata_secret_api_key: PINATA_SECRET_API_KEY
            }
        });
        console.log('✅ File pinned! IPFS hash:', response.data.IpfsHash);
        return response.data.IpfsHash;
    } catch (err) {
        console.error('❌ Error uploading to Pinata:', err.response?.data || err.message);
    }
}

module.exports = { uploadEncryptedFile };
