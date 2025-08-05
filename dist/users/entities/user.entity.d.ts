export declare class User {
    id: string;
    email: string;
    username: string;
    organizationId: string;
    password: string;
    createdAt: Date;
    updatedAt: Date;
    constructor(partial: Partial<User>);
}
