import { NextResponse } from 'next/server';
import { addProductVector, queryProductVector } from '../../../../lib/chroma';

export async function POST(request) {
  try {
    const { queryText, catalog, sync } = await request.json();
    
    // Optional: Index/Sync catalog items first
    if (sync && catalog && catalog.length > 0) {
      for (const prod of catalog) {
        await addProductVector({
          id: prod.id,
          name: prod.name,
          category: prod.category || 'General',
          description: prod.description || '',
          price: prod.price
        });
      }
    }
    
    // Query Chroma DB collection
    const searchResults = await queryProductVector(queryText || '', 3);
    
    return NextResponse.json({
      success: true,
      queryText,
      results: searchResults
    });
  } catch (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
