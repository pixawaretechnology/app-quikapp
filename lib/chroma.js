// Chroma DB REST API Client (direct fetch calls)
// This avoids bundling errors with webpack due to heavy chromadb package dependencies.

const chromaUrl = process.env.CHROMA_URL || 'http://localhost:8000';

async function request(path, options = {}) {
  const url = `${chromaUrl}${path}`;
  const response = await fetch(url, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
  });
  if (!response.ok) {
    throw new Error(`Chroma API Error: ${response.statusText}`);
  }
  return response.json();
}

// Get or create collection
export async function getCollection() {
  try {
    // List existing collections
    const collections = await request('/api/v1/collections');
    let collection = collections.find(c => c.name === "ecommerce_products");
    
    if (!collection) {
      collection = await request('/api/v1/collections', {
        method: 'POST',
        body: JSON.stringify({
          name: "ecommerce_products",
          metadata: { "hnsw:space": "cosine" }
        })
      });
    }
    return collection;
  } catch (e) {
    console.warn('[Chroma Client] Failed to reach server. Falling back to local simulation.', e.message);
    return null;
  }
}

// Add products into vector database
export async function addProductVector({ id, name, category, description, price }) {
  const coll = await getCollection();
  const documentText = `${name} is a ${category} item. Description: ${description}. Price: ${price}`;
  
  if (coll && coll.id) {
    try {
      // Mock simple float vector embedding representation for testing (e.g. 5 dimensions)
      const mockEmbedding = [0.1, 0.2, 0.3, 0.4, 0.5];
      await request(`/api/v1/collections/${coll.id}/add`, {
        method: 'POST',
        body: JSON.stringify({
          ids: [id],
          embeddings: [mockEmbedding],
          documents: [documentText],
          metadatas: [{ name, category, price: Number(price) }]
        })
      });
      console.log(`[Chroma REST] Product ${id} vector added.`);
    } catch (e) {
      console.error('[Chroma REST] Error adding document:', e.message);
    }
  } else {
    console.log(`[Chroma Fallback] Vector added: ${id} -> "${documentText}"`);
  }
}

// Query recommendations/semantic search
export async function queryProductVector(queryText, limit = 3) {
  const coll = await getCollection();
  if (coll && coll.id) {
    try {
      // Mock embedding query vector
      const mockQueryEmbedding = [0.1, 0.2, 0.3, 0.4, 0.5];
      const results = await request(`/api/v1/collections/${coll.id}/query`, {
        method: 'POST',
        body: JSON.stringify({
          query_embeddings: [mockQueryEmbedding],
          n_results: limit
        })
      });
      return results;
    } catch (e) {
      console.error('[Chroma REST] Error querying collection:', e.message);
    }
  }
  
  // Fallback to local simulator
  return mockVectorQuery(queryText, limit);
}

// Local simulation of vector search similarity
function mockVectorQuery(queryText, limit) {
  const dataset = [
    { id: 'f1', name: 'Classic Leather Jacket', category: 'Outerwear', price: 4999, description: 'Premium top-grain leather jacket with vintage finish.' },
    { id: 'f2', name: 'Minimalist Gold Necklace', category: 'Jewelry', price: 2499, description: '18k gold-plated dainty necklace for everyday elegance.' },
    { id: 'f3', name: 'Summer Linen Dress', category: 'Dresses', price: 1899, description: 'Lightweight, breathable linen dress perfect for warm days.' },
    { id: 'f4', name: 'Retro Canvas Sneakers', category: 'Footwear', price: 1599, description: 'Comfortable casual sneakers with vulcanized rubber sole.' },
    { id: 'g1', name: 'Organic Avocados (Pack of 3)', category: 'Fresh Produce', price: 180, description: 'Creamy, rich avocados sourced directly from local organic farms.' },
    { id: 'g2', name: 'Whole Wheat Sourdough Bread', category: 'Bakery', price: 90, description: 'Freshly baked daily with natural wild yeast starter.' },
    { id: 'g3', name: 'Extra Virgin Olive Oil (1L)', category: 'Pantry', price: 850, description: 'Cold-pressed extra virgin olive oil from Spain.' },
    { id: 'g4', name: 'Greek Yogurt (Plain, 500g)', category: 'Dairy', price: 140, description: 'Thick, creamy traditional Greek yogurt high in protein.' }
  ];

  const queryTerms = queryText.toLowerCase().split(/\s+/);
  
  const scored = dataset.map(p => {
    let score = 0;
    const searchString = `${p.name} ${p.category} ${p.description}`.toLowerCase();
    
    for (const term of queryTerms) {
      if (searchString.includes(term)) score += 1.0;
    }
    
    return { ...p, score };
  });

  scored.sort((a, b) => b.score - a.score);
  
  return {
    ids: [scored.slice(0, limit).map(p => p.id)],
    documents: [scored.slice(0, limit).map(p => p.name)],
    metadatas: [scored.slice(0, limit).map(p => ({ name: p.name, category: p.category, price: p.price }))]
  };
}
