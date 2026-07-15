import { NextResponse } from 'next/server';
import { query } from '../../../lib/db';

export async function POST(request) {
  try {
    const { email } = await request.json();
    
    // Query user profile from MySQL pool
    const users = await query(
      'SELECT * FROM users WHERE email = ? LIMIT 1', 
      [email]
    );

    if (users && users.length > 0) {
      return NextResponse.json({ 
        success: true, 
        user: users[0] 
      });
    } else {
      // Return custom user role as standard fallback
      return NextResponse.json({ 
        success: true, 
        user: { id: 99, email, role: 'user', company: 'Custom Store' } 
      });
    }
  } catch (error) {
    return NextResponse.json(
      { success: false, error: error.message }, 
      { status: 500 }
    );
  }
}
