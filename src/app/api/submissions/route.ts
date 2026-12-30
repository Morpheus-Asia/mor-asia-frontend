import { NextResponse } from 'next/server';
import { createSubmission } from 'morpheus-asia/lib/strapi';
import { isFormClosed } from 'morpheus-asia/lib/closed-forms';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { formDocumentId, content } = body;

    if (!formDocumentId || !content) {
      return NextResponse.json(
        { error: 'Missing required fields: formDocumentId and content' },
        { status: 400 }
      );
    }

    if (isFormClosed(formDocumentId)) {
      return NextResponse.json(
        { error: 'This form is not open at the moment' },
        { status: 403 }
      );
    }

    const submission = await createSubmission(formDocumentId, content);
    return NextResponse.json(submission);
  } catch (error) {
    console.error('Error creating submission:', error);
    return NextResponse.json(
      { error: 'Failed to create submission' },
      { status: 500 }
    );
  }
}
