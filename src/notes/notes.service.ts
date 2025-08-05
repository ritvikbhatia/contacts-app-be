import { Injectable, NotFoundException } from '@nestjs/common';
import { v4 as uuidv4 } from 'uuid';
import { Note } from './entities/note.entity';
import { CreateNoteDto } from './dto/create-note.dto';
import { UpdateNoteDto } from './dto/update-note.dto';
import { AuditLogService } from '../audit-logs/audit-logs.service';
import { AuditAction } from '../audit-logs/entities/audit-log.entity';

@Injectable()
export class NotesService {
  private notes: Note[] = [];

  constructor(private readonly auditLogService: AuditLogService) {}

  async create(
    contactId: string,
    createNoteDto: CreateNoteDto,
    organizationId: string,
    userId: string,
  ): Promise<Note> {
    const newNote = new Note({
      id: uuidv4(),
      contactId,
      organizationId,
      content: createNoteDto.content,
      createdAt: new Date(),
      updatedAt: new Date(),
      createdBy: userId,
      updatedBy: userId,
    });

    this.notes.push(newNote);

    // Create audit log
    await this.auditLogService.createLog(
      'NOTE',
      newNote.id,
      organizationId,
      AuditAction.CREATE,
      userId,
      undefined,
      { ...newNote },
    );

    return newNote;
  }

  findByContact(contactId: string, organizationId: string): Promise<Note[]> {
    return Promise.resolve(
      this.notes.filter(
        (note) =>
          note.contactId === contactId &&
          note.organizationId === organizationId,
      ),
    );
  }

  findOne(id: string, organizationId: string): Promise<Note> {
    const note = this.notes.find(
      (note) => note.id === id && note.organizationId === organizationId,
    );

    if (!note) {
      throw new NotFoundException('Note not found');
    }

    return Promise.resolve(note);
  }

  async update(
    id: string,
    updateNoteDto: UpdateNoteDto,
    organizationId: string,
    userId: string,
  ): Promise<Note> {
    const noteIndex = this.notes.findIndex(
      (note) => note.id === id && note.organizationId === organizationId,
    );

    if (noteIndex === -1) {
      throw new NotFoundException('Note not found');
    }

    const oldNote = { ...this.notes[noteIndex] };
    const updatedNote = new Note({
      ...this.notes[noteIndex],
      ...updateNoteDto,
      updatedAt: new Date(),
      updatedBy: userId,
    });

    this.notes[noteIndex] = updatedNote;

    // Create audit log
    await this.auditLogService.createLog(
      'NOTE',
      id,
      organizationId,
      AuditAction.UPDATE,
      userId,
      oldNote,
      updatedNote,
    );

    return updatedNote;
  }

  async remove(
    id: string,
    organizationId: string,
    userId: string,
  ): Promise<void> {
    const noteIndex = this.notes.findIndex(
      (note) => note.id === id && note.organizationId === organizationId,
    );

    if (noteIndex === -1) {
      throw new NotFoundException('Note not found');
    }

    const deletedNote = { ...this.notes[noteIndex] };
    this.notes.splice(noteIndex, 1);

    // Create audit log
    await this.auditLogService.createLog(
      'NOTE',
      id,
      organizationId,
      AuditAction.DELETE,
      userId,
      deletedNote,
      undefined,
    );
  }
}
