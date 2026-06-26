import { NextResponse } from 'next/server';
import { getAdminClient } from '../../../lib/supabaseAdmin';

export async function GET() {
  try {
    const supabase = getAdminClient();
    const { data, error } = await supabase
      .from('products')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Products GET error:', error.message);
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({ products: data });
  } catch (e) {
    console.error('Products GET unhandled error:', e.message);
    return NextResponse.json({ error: e.message }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const body = await request.json();
    const { name, cat, price, oldPrice, description, img, badge } = body;

    if (!name || !price) {
      return NextResponse.json({ error: 'Name and price are required.' }, { status: 400 });
    }

    const supabase = getAdminClient();
    const { data, error } = await supabase
      .from('products')
      .insert({
        name,
        cat: cat || 'general',
        price,
        old_price: oldPrice || null,
        description: description || '',
        img: img || '',
        badge: badge || null
      })
      .select()
      .single();

    if (error) {
      console.error('Products POST error:', error.message);
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({ product: data });
  } catch (e) {
    console.error('Products POST unhandled error:', e.message);
    return NextResponse.json({ error: e.message }, { status: 500 });
  }
}
