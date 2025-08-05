export declare class LoginResponseDto {
    access_token: string;
    user: {
        id: string;
        email: string;
        username: string;
        organizationId: string;
        createdAt: Date;
        updatedAt: Date;
    };
}
