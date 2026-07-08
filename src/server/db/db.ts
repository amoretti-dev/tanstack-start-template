import { Database } from './types' // this is the Database interface we defined earlier
import * as tedious from 'tedious'
import * as tarn from 'tarn'
import { Kysely, MssqlDialect, ParseJSONResultsPlugin } from 'kysely'

const dbConfig = {
    server: process.env.DB_HOST!,
    port: Number(process.env.DB_PORT ?? 1433),
    database: process.env.DB_NAME!,
    user: process.env.DB_USER!,
    password: process.env.DB_PASSWORD!,
    options: {
        encrypt: true,
        // true in locale con certificato self-signed, false in produzione/Azure
        trustServerCertificate: process.env.NODE_ENV !== 'production',
    }
}
const dialect = new MssqlDialect({
    tarn: {
        ...tarn,
        options: {
            min: 0,
            max: 10,
        },
    },
    tedious: {
        ...tedious,
        connectionFactory: () => new tedious.Connection({
            authentication: {
                options: {
                    password: dbConfig.password,
                    userName: dbConfig.user,
                },
                type: 'default',
            },
            options: {
                database: dbConfig.database,
                port: dbConfig.port,
                trustServerCertificate: dbConfig.options.trustServerCertificate,
                encrypt: dbConfig.options.encrypt
            },
            server: dbConfig.server,
        }),
    },
})

// Database interface is passed to Kysely's constructor, and from now on, Kysely 
// knows your database structure.
// Dialect is passed to Kysely's constructor, and from now on, Kysely knows how 
// to communicate with your database.
export const db = new Kysely<Database>({
    dialect,
    plugins: [new ParseJSONResultsPlugin()]
})