import { config } from 'dotenv'
import { Pool} from 'pg'
config()

const pool = new Pool({
  user:process.env.DB_USER,
  port:process.env.DB_PORT,
  host:process.env.DB_HOST,
  database:process.env.DB_DATABASE,
  password:process.env.DB_PASSWORD
})

async function connect_db() {
  try {
    await pool.connect()
    console.log('✅ db connected');
    
  } catch (error) {
    console.log(error.message);
    throw new Error
  }
} connect_db()
export default pool;