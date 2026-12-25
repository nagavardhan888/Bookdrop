import {config as conf} from 'dotenv'
conf();

const _config ={
  port : process.env.port,
  dbURL:process.env.MONGODB_URL,
  env: process.env.NODE_ENV ,
  JWT_SECRET:process.env.JWT_SECRET
}

export const config = Object.freeze(_config)