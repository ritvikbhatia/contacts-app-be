export class Note {
  id: string;
  contactId: string;
  organizationId: string;
  content: string;
  createdAt: Date;
  updatedAt: Date;
  createdBy: string; // User ID who created the note
  updatedBy: string; // User ID who last updated the note

  constructor(partial: Partial<Note>) {
    Object.assign(this, partial);
  }
}
