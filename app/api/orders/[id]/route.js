import { NextResponse } from 'next/server';
import { getAdminClient } from '../../../../lib/supabaseAdmin';

const VALID_STATUSES = ['pending', 'confirmed', 'shipped'];

export async function PATCH(request, { params }) {
  try {
    const id = params.id;
    const body = await request.json();
    const { status } = body;

    if (!VALID_STATUSES.includes(status)) {
      return NextResponse.json({ error: 'Invalid status value.' }, { status: 400 });
    }

    const supabase = getAdminClient();
    const { data, error } = await supabase
      .from('orders')
      .update({ status })
      .eq('id', id)
      .select()
      .single();

    if (error) {
      console.error('Order PATCH error:', error.message);
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({ order: data });
  } catch (e) {
    console.error('Order PATCH unhandled error:', e.message);
    return NextResponse.json({ error: e.message }, { status: 500 });
  }
}

export async function DELETE(request, { params }) {
  try {
    const id = params.id;
    const supabase = getAdminClient();
    const { error } = await supabase
      .from('orders')
      .delete()
      .eq('id', id);

    if (error) {
      console.error('Order DELETE error:', error.message);
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({ success: true });
  } catch (e) {
    console.error('Order DELETE unhandled error:', e.message);
    return NextResponse.json({ error: e.message }, { status: 500 });
  }
}
