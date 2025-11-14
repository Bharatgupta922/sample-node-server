const Sequelize = require('sequelize')
const database = require('./database')


const db = {}
async function initialize () {
  database
  .authenticate()
  .then(() => {
    console.log('DB connected Successfully')
  })
  .catch((err) => {
    console.log(err.message)
  })

  database.sync({
    force: false
  })

  db.Sequelize = Sequelize
  db.sequelize = database

  db.joke = require('../models/joke')(database, Sequelize)



}

initialize()

module.exports = db