import {config as conf} from 'dotenv'
conf();

const dbURL = process.env.MONGODB_URL;

const _config ={
  port : process.env.port,
  dbURL,
  env: process.env.NODE_ENV 
}



export const config = Object.freeze(_config)