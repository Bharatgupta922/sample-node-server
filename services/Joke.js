const Sequelize = require('sequelize')
const Base = require('./base')
// const http = require('http')
const JOKE_URL = process.env.JOKE_HOST

class Joke extends Base {

    async insertJokes() {
        const jokePromiseCalls = []
        for (let index = 0; index < this.count || 0 ; ++index) {
            const jokeData = await fetch(JOKE_URL).then(response => response.json())
            jokePromiseCalls.push(jokeData)
        }
        const jokes = await Promise.all(jokePromiseCalls)
        await this.db.joke.bulkCreate((jokes || []).map(each => {
            return {
                ...each,
                created_at: Sequelize.fn('NOW'),
                updated_at: Sequelize.fn('NOW')
            }
        }))
    }
}

module.exports = Joke