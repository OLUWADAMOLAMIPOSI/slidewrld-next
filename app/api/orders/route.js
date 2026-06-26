import { NextResponse } from 'next/server';
import { getAdminClient } from '../../../lib/supabaseAdmin';

export async function GET() {
  try {
    const supabase = getAdminClient();
    const { data, error } = await supabase
      .from('orders')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Orders GET error:', error.message);
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({ orders: data });
  } catch (e) {
    console.error('Orders GET unhandled error:', e.message);
    return NextResponse.json({ error: e.message }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const body = await request.json();
    const { name, email, phone, address, items, total, hasProof } = body;

    if (!name || !email || !items || !items.length) {
      return NextResponse.json({ error: 'Missing required order fields.' }, { status: 400 });
    }

    const orderId = 'SW' + Date.now();

    const supabase = getAdminClient();
    const { data, error } = await supabase
      .from('orders')
      .insert({
        id: orderId,
        name,
        email,
        phone,
        address,
        items,
        total,
        has_proof: !!hasProof,
        status: 'pending'
      })
      .select()
      .single();

    if (error) {
      console.error('Orders POST error:', error.message);
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({ order: data });
  } catch (e) {
    console.error('Orders POST unhandled error:', e.message);
    return NextResponse.json({ error: e.message }, { status: 500 });
  }
}
