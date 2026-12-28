import {config as conf} from 'dotenv'
conf();

const _config ={
  port : process.env.port,
  dbURL:process.env.MONGODB_URL,
  env: process.env.NODE_ENV ,
  JWT_SECRET:process.env.JWT_SECRET,
  cloud_name:process.env.cloud_name,
  api_key: process.env.api_key,
  api_secret: process.env.api_secret,
  CLIENT_URL: process.env.CLIENT_URL
}

export const config = Object.freeze(_config)