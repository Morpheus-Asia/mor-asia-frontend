import { NextResponse } from 'next/server';
import { getForms } from 'morpheus-asia/lib/strapi';
import { isFormClosed } from 'morpheus-asia/lib/closed-forms';

export async function GET() {
  try {
    const forms = await getForms();
    return NextResponse.json({
      ...forms,
      data: forms.data.filter((form) => !isFormClosed(form.Slug)),
    });
  } catch (error) {
    console.error('Error fetching forms:', error);
    return NextResponse.json(
      { error: 'Failed to fetch forms' },
      { status: 500 }
    );
  }
}
