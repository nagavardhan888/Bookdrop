import app from './index.ts';
import {config} from './config/config.ts'
const port = config || 8080;


app.listen(port,()=>{
    console.log("the server is running at port: ",port);
})