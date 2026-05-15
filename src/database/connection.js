function connectDatabase(config){
    return{
        status: "connected",
        url: config.database.url
    };
}
module.exports = connectDatabase;