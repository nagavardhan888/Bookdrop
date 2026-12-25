import app from './index.ts';
import {config} from './config/config.ts'
import connectDB from './config/dbconnect.ts';

const startServer = async()=>{

await connectDB();
const port = config.port || 8080;
app.listen(port,()=>{
    console.log("the server is running at port: ",port);
})

}

startServer().catch((err)=>{
    console.log("error while connection to server ",err)
})