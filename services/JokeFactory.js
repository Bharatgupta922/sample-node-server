const Joke = require("./Joke")

class JokeFactory {
    static get (type, params) {
        const implementation = { 
            joke: Joke
        }
        if (implementation[type]) {
            return new implementation[type](params)
        }
        throw new Error('Factory not present')
    }
}


module.exports = JokeFactory