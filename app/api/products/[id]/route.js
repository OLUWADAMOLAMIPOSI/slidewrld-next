import { NextResponse } from 'next/server';
import { getAdminClient } from '../../../../lib/supabaseAdmin';

export async function PATCH(request, { params }) {
  try {
    const id = params.id;
    const body = await request.json();
    const updates = {};

    if (body.name !== undefined) updates.name = body.name;
    if (body.cat !== undefined) updates.cat = body.cat;
    if (body.price !== undefined) updates.price = body.price;
    if (body.oldPrice !== undefined) updates.old_price = body.oldPrice;
    if (body.description !== undefined) updates.description = body.description;
    if (body.img !== undefined) updates.img = body.img;
    if (body.badge !== undefined) updates.badge = body.badge;

    const supabase = getAdminClient();
    const { data, error } = await supabase
      .from('products')
      .update(updates)
      .eq('id', id)
      .select()
      .single();

    if (error) {
      console.error('Product PATCH error:', error.message);
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({ product: data });
  } catch (e) {
    console.error('Product PATCH unhandled error:', e.message);
    return NextResponse.json({ error: e.message }, { status: 500 });
  }
}

export async function DELETE(request, { params }) {
  try {
    const id = params.id;
    const supabase = getAdminClient();
    const { error } = await supabase
      .from('products')
      .delete()
      .eq('id', id);

    if (error) {
      console.error('Product DELETE error:', error.message);
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({ success: true });
  } catch (e) {
    console.error('Product DELETE unhandled error:', e.message);
    return NextResponse.json({ error: e.message }, { status: 500 });
  }
}
