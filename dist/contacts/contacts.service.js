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
exports.ContactsService = void 0;
const common_1 = require("@nestjs/common");
const uuid_1 = require("uuid");
const contact_entity_1 = require("./entities/contact.entity");
const audit_logs_service_1 = require("../audit-logs/audit-logs.service");
const audit_log_entity_1 = require("../audit-logs/entities/audit-log.entity");
let ContactsService = class ContactsService {
    auditLogService;
    contacts = [];
    constructor(auditLogService) {
        this.auditLogService = auditLogService;
    }
    async create(createContactDto, organizationId, userId) {
        const newContact = new contact_entity_1.Contact({
            id: (0, uuid_1.v4)(),
            organizationId,
            firstName: createContactDto.firstName,
            lastName: createContactDto.lastName,
            email: createContactDto.email,
            phone: createContactDto.phone,
            company: createContactDto.company,
            jobTitle: createContactDto.jobTitle,
            address: createContactDto.address,
            city: createContactDto.city,
            state: createContactDto.state,
            zipCode: createContactDto.zipCode,
            country: createContactDto.country,
            createdAt: new Date(),
            updatedAt: new Date(),
            createdBy: userId,
            updatedBy: userId,
        });
        this.contacts.push(newContact);
        await this.auditLogService.createLog('CONTACT', newContact.id, organizationId, audit_log_entity_1.AuditAction.CREATE, userId, undefined, { ...newContact });
        return newContact;
    }
    findAll(organizationId) {
        return Promise.resolve(this.contacts.filter((contact) => contact.organizationId === organizationId));
    }
    findOne(id, organizationId) {
        const contact = this.contacts.find((contact) => contact.id === id && contact.organizationId === organizationId);
        if (!contact) {
            throw new common_1.NotFoundException('Contact not found');
        }
        return Promise.resolve(contact);
    }
    async update(id, updateContactDto, organizationId, userId) {
        const contactIndex = this.contacts.findIndex((contact) => contact.id === id && contact.organizationId === organizationId);
        if (contactIndex === -1) {
            throw new common_1.NotFoundException('Contact not found');
        }
        const oldContact = { ...this.contacts[contactIndex] };
        const updatedContact = {
            ...this.contacts[contactIndex],
            ...updateContactDto,
            updatedAt: new Date(),
            updatedBy: userId,
        };
        this.contacts[contactIndex] = new contact_entity_1.Contact(updatedContact);
        await this.auditLogService.createLog('CONTACT', id, organizationId, audit_log_entity_1.AuditAction.UPDATE, userId, oldContact, updatedContact);
        return new contact_entity_1.Contact(updatedContact);
    }
    async remove(id, organizationId, userId) {
        const contactIndex = this.contacts.findIndex((contact) => contact.id === id && contact.organizationId === organizationId);
        if (contactIndex === -1) {
            throw new common_1.NotFoundException('Contact not found');
        }
        const deletedContact = { ...this.contacts[contactIndex] };
        this.contacts.splice(contactIndex, 1);
        await this.auditLogService.createLog('CONTACT', id, organizationId, audit_log_entity_1.AuditAction.DELETE, userId, deletedContact, undefined);
    }
    findBySearch(organizationId, searchTerm) {
        const searchLower = searchTerm.toLowerCase();
        return Promise.resolve(this.contacts.filter((contact) => contact.organizationId === organizationId &&
            (contact.firstName.toLowerCase().includes(searchLower) ||
                contact.lastName.toLowerCase().includes(searchLower) ||
                contact.email?.toLowerCase().includes(searchLower) ||
                contact.phone?.includes(searchTerm) ||
                contact.company?.toLowerCase().includes(searchLower))));
    }
};
exports.ContactsService = ContactsService;
exports.ContactsService = ContactsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [audit_logs_service_1.AuditLogService])
], ContactsService);
//# sourceMappingURL=contacts.service.js.map