import { User } from './entities/user.entity';
import { CreateUserDto } from './dto/create-user.dto';
export declare class UsersService {
    private users;
    create(createUserDto: CreateUserDto): Promise<User>;
    findByEmail(email: string): Promise<User | undefined>;
    findByEmailAndOrganization(email: string, organizationId: string): Promise<User | undefined>;
    findById(id: string): Promise<User | undefined>;
    findByOrganization(organizationId: string): Promise<User[]>;
    findAll(): Promise<User[]>;
    validatePassword(user: User, password: string): Promise<boolean>;
}
