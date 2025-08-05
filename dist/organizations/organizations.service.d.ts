import { Organization } from './entities/organization.entity';
import { CreateOrganizationDto } from './dto/create-organization.dto';
export declare class OrganizationsService {
    private organizations;
    create(createOrganizationDto: CreateOrganizationDto): Promise<Organization>;
    findById(id: string): Promise<Organization | undefined>;
    findAll(): Promise<Organization[]>;
    update(id: string, updateData: Partial<CreateOrganizationDto>): Promise<Organization>;
    remove(id: string): Promise<void>;
}
