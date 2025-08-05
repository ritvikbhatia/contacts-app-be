import { JwtService } from '@nestjs/jwt';
import { UsersService } from '../users/users.service';
import { OrganizationsService } from '../organizations/organizations.service';
import { User } from '../users/entities/user.entity';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';
export declare class AuthService {
    private usersService;
    private organizationsService;
    private jwtService;
    constructor(usersService: UsersService, organizationsService: OrganizationsService, jwtService: JwtService);
    validateUser(email: string, password: string): Promise<User | null>;
    login(loginDto: LoginDto): Promise<{
        access_token: string;
        user: User;
    }>;
    register(registerDto: RegisterDto): Promise<{
        access_token: string;
        user: User;
    }>;
    getProfile(userId: string): Promise<User>;
}
