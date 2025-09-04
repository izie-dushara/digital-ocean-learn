import bcrypt from "bcrypt";
import { Pool } from "pg";

export default defineEventHandler(async (event) => {
    const config = useRuntimeConfig();

    const pool = new Pool({
        user: config.dbUser,
        host: config.dbHost,
        database: config.dbName,
        password: config.dbPassword,
        port: Number(config.dbPort),
        ssl: {
            rejectUnauthorized: false,
        },
    });

    const body = await readBody(event);
    const { username, email, password } = body;

    if (!username || !email || !password) {
        throw createError({
            statusCode: 400,
            statusMessage: "All fields are required",
        });
    }

    const passwordHash = await bcrypt.hash(password, 10);

    try {
        const result = await pool.query(
            `INSERT INTO users (username, email, password_hash)
			 VALUES ($1, $2, $3)	
			 RETURNING user_id, username, email, created_at
			`,
            [username, email, passwordHash]
        );
        return result.rows[0]; // return new user info
    } catch (err: any) {
        throw createError({
            statusCode: 500,
            statusMessage: err.message,
        });
    }
});
