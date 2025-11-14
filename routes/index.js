const express = require('express')
const { insertJokes } = require('../handlers')
const router = express.Router()

router.post('/', insertJokes)

module.exports = router