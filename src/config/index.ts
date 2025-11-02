// This file contains all the basic configuration logic for the app server to work
import dotenv from 'dotenv';

type ServerConfig = {
    PORT: number
}

function loadEnv() {
    dotenv.config();
    console.log(`Environment variables loaded`);
}
type DbConfig={
    DB_HOST:string,
    DB_NAME:string,
    DB_PASSWORD:string,
    DB_USER:string
}


loadEnv();

export const serverConfig: ServerConfig = {
    PORT: Number(process.env.PORT) || 3001
};
export const dbConfig:DbConfig={
    DB_HOST:process.env.DB_HOST || 'localhost',
    DB_NAME:process.env.DB_NAME || 'center_dev',
    DB_USER:process.env.DB_USER || 'cult',
    DB_PASSWORD:process.env.DB_PASSWORD || 'cult'
}