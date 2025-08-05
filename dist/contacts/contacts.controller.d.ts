import { ContactsService } from './contacts.service';
import { CreateContactDto } from './dto/create-contact.dto';
import { UpdateContactDto } from './dto/update-contact.dto';
import type { AuthenticatedRequest } from '../auth/interfaces/authenticated-request.interface';
export declare class ContactsController {
    private readonly contactsService;
    constructor(contactsService: ContactsService);
    create(createContactDto: CreateContactDto, req: AuthenticatedRequest): Promise<import("./entities/contact.entity").Contact>;
    findAll(req: AuthenticatedRequest, search?: string): Promise<import("./entities/contact.entity").Contact[]>;
    findOne(id: string, req: AuthenticatedRequest): Promise<import("./entities/contact.entity").Contact>;
    update(id: string, updateContactDto: UpdateContactDto, req: AuthenticatedRequest): Promise<import("./entities/contact.entity").Contact>;
    remove(id: string, req: AuthenticatedRequest): Promise<void>;
}
