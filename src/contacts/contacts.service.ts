import { Injectable, NotFoundException } from '@nestjs/common';
import { v4 as uuidv4 } from 'uuid';
import { Contact } from './entities/contact.entity';
import { CreateContactDto } from './dto/create-contact.dto';
import { UpdateContactDto } from './dto/update-contact.dto';
import { AuditLogService } from '../audit-logs/audit-logs.service';
import { AuditAction } from '../audit-logs/entities/audit-log.entity';

@Injectable()
export class ContactsService {
  private contacts: Contact[] = [];

  constructor(private readonly auditLogService: AuditLogService) {}

  async create(
    createContactDto: CreateContactDto,
    organizationId: string,
    userId: string,
  ): Promise<Contact> {
    const newContact = new Contact({
      id: uuidv4(),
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

    // Create audit log
    await this.auditLogService.createLog(
      'CONTACT',
      newContact.id,
      organizationId,
      AuditAction.CREATE,
      userId,
      undefined,
      { ...newContact },
    );

    return newContact;
  }

  findAll(organizationId: string): Promise<Contact[]> {
    return Promise.resolve(
      this.contacts.filter(
        (contact) => contact.organizationId === organizationId,
      ),
    );
  }

  findOne(id: string, organizationId: string): Promise<Contact> {
    const contact = this.contacts.find(
      (contact) =>
        contact.id === id && contact.organizationId === organizationId,
    );

    if (!contact) {
      throw new NotFoundException('Contact not found');
    }

    return Promise.resolve(contact);
  }

  async update(
    id: string,
    updateContactDto: UpdateContactDto,
    organizationId: string,
    userId: string,
  ): Promise<Contact> {
    const contactIndex = this.contacts.findIndex(
      (contact) =>
        contact.id === id && contact.organizationId === organizationId,
    );

    if (contactIndex === -1) {
      throw new NotFoundException('Contact not found');
    }

    const oldContact = { ...this.contacts[contactIndex] };
    const updatedContact = {
      ...this.contacts[contactIndex],
      ...updateContactDto,
      updatedAt: new Date(),
      updatedBy: userId,
    };

    this.contacts[contactIndex] = new Contact(updatedContact);

    // Create audit log
    await this.auditLogService.createLog(
      'CONTACT',
      id,
      organizationId,
      AuditAction.UPDATE,
      userId,
      oldContact,
      updatedContact,
    );

    return new Contact(updatedContact);
  }

  async remove(
    id: string,
    organizationId: string,
    userId: string,
  ): Promise<void> {
    const contactIndex = this.contacts.findIndex(
      (contact) =>
        contact.id === id && contact.organizationId === organizationId,
    );

    if (contactIndex === -1) {
      throw new NotFoundException('Contact not found');
    }

    const deletedContact = { ...this.contacts[contactIndex] };
    this.contacts.splice(contactIndex, 1);

    // Create audit log
    await this.auditLogService.createLog(
      'CONTACT',
      id,
      organizationId,
      AuditAction.DELETE,
      userId,
      deletedContact,
      undefined,
    );
  }

  findBySearch(organizationId: string, searchTerm: string): Promise<Contact[]> {
    const searchLower = searchTerm.toLowerCase();
    return Promise.resolve(
      this.contacts.filter(
        (contact) =>
          contact.organizationId === organizationId &&
          (contact.firstName.toLowerCase().includes(searchLower) ||
            contact.lastName.toLowerCase().includes(searchLower) ||
            contact.email?.toLowerCase().includes(searchLower) ||
            contact.phone?.includes(searchTerm) ||
            contact.company?.toLowerCase().includes(searchLower)),
      ),
    );
  }
}
