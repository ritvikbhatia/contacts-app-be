import { Contact } from './entities/contact.entity';
import { CreateContactDto } from './dto/create-contact.dto';
import { UpdateContactDto } from './dto/update-contact.dto';
import { AuditLogService } from '../audit-logs/audit-logs.service';
export declare class ContactsService {
    private readonly auditLogService;
    private contacts;
    constructor(auditLogService: AuditLogService);
    create(createContactDto: CreateContactDto, organizationId: string, userId: string): Promise<Contact>;
    findAll(organizationId: string): Promise<Contact[]>;
    findOne(id: string, organizationId: string): Promise<Contact>;
    update(id: string, updateContactDto: UpdateContactDto, organizationId: string, userId: string): Promise<Contact>;
    remove(id: string, organizationId: string, userId: string): Promise<void>;
    findBySearch(organizationId: string, searchTerm: string): Promise<Contact[]>;
}
