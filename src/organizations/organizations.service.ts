import { Injectable, NotFoundException } from '@nestjs/common';
import { v4 as uuidv4 } from 'uuid';
import { Organization } from './entities/organization.entity';
import { CreateOrganizationDto } from './dto/create-organization.dto';

@Injectable()
export class OrganizationsService {
  private organizations: Organization[] = [];

  create(createOrganizationDto: CreateOrganizationDto): Promise<Organization> {
    const newOrganization = new Organization({
      id: uuidv4(),
      name: createOrganizationDto.name,
      description: createOrganizationDto.description,
      createdAt: new Date(),
      updatedAt: new Date(),
    });

    this.organizations.push(newOrganization);
    return Promise.resolve(newOrganization);
  }

  findById(id: string): Promise<Organization | undefined> {
    return Promise.resolve(this.organizations.find((org) => org.id === id));
  }

  findAll(): Promise<Organization[]> {
    return Promise.resolve(
      this.organizations.map((org) => new Organization(org)),
    );
  }

  update(
    id: string,
    updateData: Partial<CreateOrganizationDto>,
  ): Promise<Organization> {
    const orgIndex = this.organizations.findIndex((org) => org.id === id);

    if (orgIndex === -1) {
      throw new NotFoundException('Organization not found');
    }

    const updatedOrganization = {
      ...this.organizations[orgIndex],
      ...updateData,
      updatedAt: new Date(),
    };

    this.organizations[orgIndex] = updatedOrganization;
    return Promise.resolve(new Organization(updatedOrganization));
  }

  remove(id: string): Promise<void> {
    const orgIndex = this.organizations.findIndex((org) => org.id === id);

    if (orgIndex === -1) {
      throw new NotFoundException('Organization not found');
    }

    this.organizations.splice(orgIndex, 1);
    return Promise.resolve();
  }
}
