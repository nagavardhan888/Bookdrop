import {config as conf} from 'dotenv'
conf();
const _config ={
  port : process.env.port

}

export const config = Object.freeze(_config)