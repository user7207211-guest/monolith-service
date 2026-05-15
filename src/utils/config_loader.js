function loadConfig(){
    return{
        database: {
            url: process.env.DB_URL || "localhost"
        },
        environment: "production"
    };
}
module.exports = loadConfig;