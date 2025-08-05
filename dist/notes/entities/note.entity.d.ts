export declare class Note {
    id: string;
    contactId: string;
    organizationId: string;
    content: string;
    createdAt: Date;
    updatedAt: Date;
    createdBy: string;
    updatedBy: string;
    constructor(partial: Partial<Note>);
}
