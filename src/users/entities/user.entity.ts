import { Exclude } from 'class-transformer';

export class User {
  id: string;
  email: string;
  username: string;
  organizationId: string;

  @Exclude()
  password: string;

  createdAt: Date;
  updatedAt: Date;

  constructor(partial: Partial<User>) {
    Object.assign(this, partial);
  }
}
