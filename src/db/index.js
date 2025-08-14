import { Pool } from "pg";                          // PostgreSQL malumotlar bazasini not.js malumotlar bazasi bilan ulash

const pg = new Pool({
    connectionString: 'postgres://postgres:1234@localhost:5432/library_db'
});

export default pg;