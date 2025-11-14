const Sequelize = require('sequelize')
const { development } = require('../config/config')

const database = new Sequelize(
    development.database,
    development.username,
    development.password,
    {
        host: development.host,
        dialect: development.dialect,   
        pool: {
        max: 5,
        min: 0,
        idle: 10000
        },
        logging: console.log
    },
)


module.exports = database