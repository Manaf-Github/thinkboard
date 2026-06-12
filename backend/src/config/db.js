import mongoose from "mongoose";
import dns from "node:dns";

// Force Node.js to use Google (8.8.8.8) and Cloudflare (1.1.1.1) DNS servers.
// This resolves the 'querySrv ECONNREFUSED' error caused by system/ISP DNS issues.
dns.setServers(["8.8.8.8", "1.1.1.1"]);

export const connectDB = async () => {
    try{
        await mongoose.connect(process.env.MONGO_URI);
        console.log("MONGODB CONNECTED SUCCESSFULLY");
    }   catch (error) {
        console.error("Error connecting to MONGODB",error);
        process.exit(1);
    }
};