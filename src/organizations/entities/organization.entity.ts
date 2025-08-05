import { Exclude } from 'class-transformer';

export class Organization {
  id: string;
  name: string;
  description?: string;
  createdAt: Date;
  updatedAt: Date;

  constructor(partial: Partial<Organization>) {
    Object.assign(this, partial);
  }
}
