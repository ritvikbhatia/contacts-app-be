"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Note = void 0;
class Note {
    id;
    contactId;
    organizationId;
    content;
    createdAt;
    updatedAt;
    createdBy;
    updatedBy;
    constructor(partial) {
        Object.assign(this, partial);
    }
}
exports.Note = Note;
//# sourceMappingURL=note.entity.js.map