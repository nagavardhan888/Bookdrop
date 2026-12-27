import { v2 as cloudinary } from 'cloudinary';
import {config} from './config.ts'
(async function() {

    // Configuration
    const cloud_name = config.cloud_name
    const apiKey = config.api_key;
    const apiSecret = config.api_secret;


    if (!cloud_name ||!apiKey || !apiSecret) {
        return ('Cloudinary API key and secret must be configured');
    }

    cloudinary.config({
        cloud_name: cloud_name,
        api_key: apiKey,
        api_secret: apiSecret
    });
      
})();

export default cloudinary