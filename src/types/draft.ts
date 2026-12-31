export interface EmailDraft {
  id: string;
  to: string;
  subject: string;
  greeting: string;
  body: string;
  closing: string;
  updatedAt: string;
}
