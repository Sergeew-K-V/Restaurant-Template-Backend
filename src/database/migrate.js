const fs = require('fs')
const path = require('path')
require('dotenv/config')
const { Client } = require('pg')

const directoryPath = './src/database/migrations'

fs.readdir(directoryPath, (err, files) => {
    if (err) {
        console.error('Error reading directory:', err)
        return
    }

    files.reverse().forEach((file) => {
        const filePath = path.join(directoryPath, file)

        fs.readFile(filePath, 'utf8', (readErr, data) => {
            if (readErr) {
                console.error(`Error reading file ${file}:`, readErr)
                return
            }
            console.log(`Content of ${file}:\n`, data)
            // Basic splitting, may need refinement for complex SQL
            const queries = data
                .replace(/(\r\n|\n|\r)/gm, ' ') // Remove newlines
                .replace(/\s+/g, ' ') // Excess white space
                .split(';') // Split into statements
                .map((query) => query.trim()) // Trim whitespace
                .filter((query) => query.length > 0) // Remove empty strings
            console.log('🚀 ~ queries:', queries)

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

                client.connect().then(async () => {
                    console.log('Connected to database')

                    for (const query of queries) {
                        try {
                            await client.query(query)
                            console.log(
                                `✅ Executed: ${query.substring(0, 50)}...`
                            )
                        } catch (queryError) {
                            console.error(
                                `❌ Error executing query: ${query}`,
                                queryError
                            )
                        }
                    }

                    console.log('Database migrated')
                    await client.end()
                })
            } catch (error) {
                console.error('Error connecting to database:', error)
                process.exit(1)
            }
        })
    })
})
