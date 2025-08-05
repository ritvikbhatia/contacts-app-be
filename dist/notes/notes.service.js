"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.NotesService = void 0;
const common_1 = require("@nestjs/common");
const uuid_1 = require("uuid");
const note_entity_1 = require("./entities/note.entity");
const audit_logs_service_1 = require("../audit-logs/audit-logs.service");
const audit_log_entity_1 = require("../audit-logs/entities/audit-log.entity");
let NotesService = class NotesService {
    auditLogService;
    notes = [];
    constructor(auditLogService) {
        this.auditLogService = auditLogService;
    }
    async create(contactId, createNoteDto, organizationId, userId) {
        const newNote = new note_entity_1.Note({
            id: (0, uuid_1.v4)(),
            contactId,
            organizationId,
            content: createNoteDto.content,
            createdAt: new Date(),
            updatedAt: new Date(),
            createdBy: userId,
            updatedBy: userId,
        });
        this.notes.push(newNote);
        await this.auditLogService.createLog('NOTE', newNote.id, organizationId, audit_log_entity_1.AuditAction.CREATE, userId, undefined, { ...newNote });
        return newNote;
    }
    findByContact(contactId, organizationId) {
        return Promise.resolve(this.notes.filter((note) => note.contactId === contactId &&
            note.organizationId === organizationId));
    }
    findOne(id, organizationId) {
        const note = this.notes.find((note) => note.id === id && note.organizationId === organizationId);
        if (!note) {
            throw new common_1.NotFoundException('Note not found');
        }
        return Promise.resolve(note);
    }
    async update(id, updateNoteDto, organizationId, userId) {
        const noteIndex = this.notes.findIndex((note) => note.id === id && note.organizationId === organizationId);
        if (noteIndex === -1) {
            throw new common_1.NotFoundException('Note not found');
        }
        const oldNote = { ...this.notes[noteIndex] };
        const updatedNote = new note_entity_1.Note({
            ...this.notes[noteIndex],
            ...updateNoteDto,
            updatedAt: new Date(),
            updatedBy: userId,
        });
        this.notes[noteIndex] = updatedNote;
        await this.auditLogService.createLog('NOTE', id, organizationId, audit_log_entity_1.AuditAction.UPDATE, userId, oldNote, updatedNote);
        return updatedNote;
    }
    async remove(id, organizationId, userId) {
        const noteIndex = this.notes.findIndex((note) => note.id === id && note.organizationId === organizationId);
        if (noteIndex === -1) {
            throw new common_1.NotFoundException('Note not found');
        }
        const deletedNote = { ...this.notes[noteIndex] };
        this.notes.splice(noteIndex, 1);
        await this.auditLogService.createLog('NOTE', id, organizationId, audit_log_entity_1.AuditAction.DELETE, userId, deletedNote, undefined);
    }
};
exports.NotesService = NotesService;
exports.NotesService = NotesService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [audit_logs_service_1.AuditLogService])
], NotesService);
//# sourceMappingURL=notes.service.js.map