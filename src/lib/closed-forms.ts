/**
 * Forms that are not accepting answers at the moment.
 * They are hidden from /forms, show a notice at their own address, and new
 * submissions are rejected. Remove an entry to open the form again.
 */
interface ClosedForm {
  slug: string;
  documentId: string;
}

const CLOSED_FORMS: ClosedForm[] = [
  // The ambassador programme is not open yet
  { slug: 'ambassador-registration', documentId: 'ocsy0ljxi7xhex32uke84aqr' },
];

export function isFormClosed(slugOrDocumentId: string): boolean {
  return CLOSED_FORMS.some(
    (form) => form.slug === slugOrDocumentId || form.documentId === slugOrDocumentId
  );
}
