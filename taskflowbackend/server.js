import cors from 'cors';
import express from 'express';
import dotenv from 'dotenv';
import morgan from 'morgan';
import cookieParser from 'cookie-parser';
import { dbConnection } from './utils/dbConnection.js';
import router from './routes/index.js';

dotenv.config();
const PORT = process.env.PORT || 5000;
const app = express();

app.use(cors({
    origin:[
        'http://localhost:3000',
        'http://localhost:5173',
    ],
    methods:['GET','POST','PUT','DELETE'],
    credentials:true,
    allowedHeaders:['Content-Type','Authorization'],
}));

app.use(morgan('dev'));
app.use(express.json());
app.use(cookieParser());
app.use(express.urlencoded({ extended: true }));
app.use('/api', router)

const startServer = async () => {
    try{
       await dbConnection();
    app.listen(PORT,() =>{
        console.log(`Server is running on port ${PORT}`);
    })
    } catch(error){
        console.log("server errror", error);
    }
}
startServer();