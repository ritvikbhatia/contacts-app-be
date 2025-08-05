import { Note } from './entities/note.entity';
import { CreateNoteDto } from './dto/create-note.dto';
import { UpdateNoteDto } from './dto/update-note.dto';
import { AuditLogService } from '../audit-logs/audit-logs.service';
export declare class NotesService {
    private readonly auditLogService;
    private notes;
    constructor(auditLogService: AuditLogService);
    create(contactId: string, createNoteDto: CreateNoteDto, organizationId: string, userId: string): Promise<Note>;
    findByContact(contactId: string, organizationId: string): Promise<Note[]>;
    findOne(id: string, organizationId: string): Promise<Note>;
    update(id: string, updateNoteDto: UpdateNoteDto, organizationId: string, userId: string): Promise<Note>;
    remove(id: string, organizationId: string, userId: string): Promise<void>;
}
