import { NotesService } from './notes.service';
import { CreateNoteDto } from './dto/create-note.dto';
import { UpdateNoteDto } from './dto/update-note.dto';
import type { AuthenticatedRequest } from '../auth/interfaces/authenticated-request.interface';
export declare class NotesController {
    private readonly notesService;
    constructor(notesService: NotesService);
    create(contactId: string, createNoteDto: CreateNoteDto, req: AuthenticatedRequest): Promise<import("./entities/note.entity").Note>;
    findAll(contactId: string, req: AuthenticatedRequest): Promise<import("./entities/note.entity").Note[]>;
    findOne(id: string, req: AuthenticatedRequest): Promise<import("./entities/note.entity").Note>;
    update(id: string, updateNoteDto: UpdateNoteDto, req: AuthenticatedRequest): Promise<import("./entities/note.entity").Note>;
    remove(id: string, req: AuthenticatedRequest): Promise<void>;
}
