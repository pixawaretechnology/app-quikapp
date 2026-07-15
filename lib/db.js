import mysql from 'mysql2/promise';

let pool;

try {
  if (process.env.MYSQL_HOST) {
    pool = mysql.createPool({
      host: process.env.MYSQL_HOST,
      user: process.env.MYSQL_USER,
      password: process.env.MYSQL_PASSWORD,
      database: process.env.MYSQL_DATABASE,
      waitForConnections: true,
      connectionLimit: 10,
      queueLimit: 0
    });
    console.log('MySQL Connection Pool created successfully.');
  }
} catch (error) {
  console.error('Failed to create MySQL Connection Pool:', error);
}

// Relational DB Query wrapper
export async function query(sql, params) {
  if (pool) {
    const [results] = await pool.execute(sql, params);
    return results;
  } else {
    // In-memory fallback simulated database for User Profile and Official Data
    console.log(`[MySQL Fallback] Simulating query: ${sql}`);
    return simulateMysqlQuery(sql, params);
  }
}

// In-Memory Database Store
const mockUsers = [
  { id: 1, email: 'admin@quikapp.co', role: 'admin', company: 'QuikApp Inc' },
  { id: 2, email: 'user@freshmart.com', role: 'user', company: 'FreshMart' },
  { id: 3, email: 'marketing@quikapp.co', role: 'marketing', company: 'QuikApp Inc' },
  { id: 4, email: 'support@quikapp.co', role: 'support', company: 'QuikApp Inc' }
];

const mockTickets = [
  { id: 'T-501', client: 'Aarav Sharma', subject: 'Android App compile error', priority: 'High', status: 'Open' },
  { id: 'T-502', client: 'Priya Patel', subject: 'Custom domain mapping pending', priority: 'Medium', status: 'In Progress' },
  { id: 'T-503', client: 'Rahul Verma', subject: 'S3 asset upload timeout', priority: 'Low', status: 'Resolved' }
];

function simulateMysqlQuery(sql, params) {
  const cleanSql = sql.toLowerCase();
  
  if (cleanSql.includes('select * from users') || cleanSql.includes('select * from accounts')) {
    if (params && params.length > 0) {
      const match = mockUsers.find(u => u.email === params[0]);
      return match ? [match] : [];
    }
    return mockUsers;
  }
  
  if (cleanSql.includes('select * from tickets') || cleanSql.includes('select * from support_tickets')) {
    return mockTickets;
  }
  
  if (cleanSql.includes('update tickets') || cleanSql.includes('update support_tickets')) {
    const status = params[0];
    const ticketId = params[1];
    const ticket = mockTickets.find(t => t.id === ticketId);
    if (ticket) ticket.status = status;
    return { affectedRows: 1 };
  }

  return { affectedRows: 0 };
}
