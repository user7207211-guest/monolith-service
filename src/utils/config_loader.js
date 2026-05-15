function loadConfig(){
    return{
        databaseUrl: process.env.DB_URL || "localhost",
        environment: "production"
    };
}
module.exports = loadConfig;