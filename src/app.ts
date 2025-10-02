import express from 'express'
import 'dotenv/config'
import authRoutes from './routes/auth.route'
import connect from './database/connect'

const app = express()
const port = process.env.PORT

async function startServer() {
    try {
        await connect()

        app.use('/auth', authRoutes)
        app.listen(port, () => {
            console.log(`App listening on port ${port}`)
        })
    } catch (error) {
        console.error('Error starting server:', error)
        process.exit(1)
    }
}

startServer()
