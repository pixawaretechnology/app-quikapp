import { NextResponse } from 'next/server';
import { query } from '../../../lib/db';

export async function GET() {
  try {
    const tickets = await query('SELECT * FROM tickets ORDER BY id DESC');
    return NextResponse.json({ success: true, tickets });
  } catch (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const { action, ticketId, status } = await request.json();
    
    if (action === 'updateStatus') {
      await query(
        'UPDATE tickets SET status = ? WHERE id = ?',
        [status, ticketId]
      );
      return NextResponse.json({ success: true, message: 'Ticket status updated.' });
    }
    
    return NextResponse.json({ success: false, error: 'Invalid action.' }, { status: 400 });
  } catch (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
