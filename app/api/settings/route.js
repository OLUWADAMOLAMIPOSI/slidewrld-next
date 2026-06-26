import { NextResponse } from 'next/server';
import { getAdminClient } from '../../../lib/supabaseAdmin';

export async function GET() {
  try {
    const supabase = getAdminClient();
    const { data, error } = await supabase
      .from('settings')
      .select('*')
      .eq('id', 1)
      .single();

    if (error) {
      console.error('Settings GET error:', error.message);
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({ settings: data });
  } catch (e) {
    console.error('Settings GET unhandled error:', e.message);
    return NextResponse.json({ error: e.message }, { status: 500 });
  }
}

export async function PATCH(request) {
  try {
    const body = await request.json();
    const updates = {};

    if (body.bankName !== undefined) updates.bank_name = body.bankName;
    if (body.accName !== undefined) updates.acc_name = body.accName;
    if (body.accNum !== undefined) updates.acc_num = body.accNum;
    if (body.adminEmail !== undefined) updates.admin_email = body.adminEmail;
    updates.updated_at = new Date().toISOString();

    const supabase = getAdminClient();
    const { data, error } = await supabase
      .from('settings')
      .update(updates)
      .eq('id', 1)
      .select()
      .single();

    if (error) {
      console.error('Settings PATCH error:', error.message);
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({ settings: data });
  } catch (e) {
    console.error('Settings PATCH unhandled error:', e.message);
    return NextResponse.json({ error: e.message }, { status: 500 });
  }
}
