const db = require("../db/dbUtils")
const JokeFactory = require("../services/JokeFactory")

const insertJokes = async (req, res) => {
    try {
        const JokeFactoryInstance = JokeFactory.get('joke', { db, count: req.body.count })
        const result = await JokeFactoryInstance.insertJokes()
        return res.status(200).json(result)
    } catch (error) {
        console.log(error)
        return res.status(404).json({ message: 'Something Went Wrong' })
    }
}


module.exports = {
    insertJokes
}