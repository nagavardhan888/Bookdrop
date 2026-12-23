import {config as conf} from 'dotenv'
conf();

const dbURL = process.env.MONGODB_URL;

const _config ={
  port : process.env.port,
  dbURL
}



export const config = Object.freeze(_config)