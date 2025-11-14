const express = require('express')
const app = express();
const jokeRoutes = require('./routes/index')
// require('dotenv').config()

// eslint-disable-next-line no-undef
const PORT = process.env.PORT

app.use(express.json())
app.use('/joke', jokeRoutes)



app.get('/', (req, res) => res.status(200).json({ message: "OK" }))

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`)
});