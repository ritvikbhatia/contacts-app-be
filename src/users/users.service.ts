import { Injectable, ConflictException } from '@nestjs/common';
import * as bcrypt from 'bcrypt';
import { v4 as uuidv4 } from 'uuid';
import { User } from './entities/user.entity';
import { CreateUserDto } from './dto/create-user.dto';

@Injectable()
export class UsersService {
  private users: User[] = [];

  async create(createUserDto: CreateUserDto): Promise<User> {
    // Check if user already exists in the same organization
    const existingUser = this.users.find(
      (user) =>
        (user.email === createUserDto.email ||
          user.username === createUserDto.username) &&
        user.organizationId === createUserDto.organizationId,
    );

    if (existingUser) {
      throw new ConflictException(
        'User with this email or username already exists in this organization',
      );
    }

    // Hash password
    const saltRounds = 10;
    const hashedPassword = await bcrypt.hash(
      createUserDto.password,
      saltRounds,
    );

    // Create new user
    const newUser = new User({
      id: uuidv4(),
      email: createUserDto.email,
      username: createUserDto.username,
      organizationId: createUserDto.organizationId,
      password: hashedPassword,
      createdAt: new Date(),
      updatedAt: new Date(),
    });

    this.users.push(newUser);
    return newUser;
  }

  findByEmail(email: string): Promise<User | undefined> {
    return Promise.resolve(this.users.find((user) => user.email === email));
  }

  findByEmailAndOrganization(
    email: string,
    organizationId: string,
  ): Promise<User | undefined> {
    return Promise.resolve(
      this.users.find(
        (user) =>
          user.email === email && user.organizationId === organizationId,
      ),
    );
  }

  findById(id: string): Promise<User | undefined> {
    return Promise.resolve(this.users.find((user) => user.id === id));
  }

  findByOrganization(organizationId: string): Promise<User[]> {
    return Promise.resolve(
      this.users
        .filter((user) => user.organizationId === organizationId)
        .map((user) => new User(user)),
    );
  }

  findAll(): Promise<User[]> {
    return Promise.resolve(this.users.map((user) => new User(user)));
  }

  async validatePassword(user: User, password: string): Promise<boolean> {
    return await bcrypt.compare(password, user.password);
  }
}
