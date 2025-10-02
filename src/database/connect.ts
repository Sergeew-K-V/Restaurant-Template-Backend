import { Client } from 'pg'
import 'dotenv/config'

async function connect() {
    try {
        console.log('Connecting to database...')

        const client = new Client({
            user: process.env.DB_USER,
            password: process.env.DB_PASSWORD,
            host: process.env.DB_HOST,
            port: parseInt(process.env.DB_PORT || '8888'),
            database: process.env.DB_NAME,
            ssl: process.env.DB_SSLMODE === 'disable' ? false : true,
        })
        await client.connect()

        console.log('Connected to database')

        return client
    } catch (error) {
        console.error('Error connecting to database:', error)
        process.exit(1)
    }
}

export default connect
