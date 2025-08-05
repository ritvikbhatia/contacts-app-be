export declare enum AuditAction {
    CREATE = "CREATE",
    UPDATE = "UPDATE",
    DELETE = "DELETE"
}
export declare class AuditLog {
    id: string;
    entityType: string;
    entityId: string;
    organizationId: string;
    action: AuditAction;
    oldValues?: Record<string, any>;
    newValues?: Record<string, any>;
    changedFields?: string[];
    performedBy: string;
    performedAt: Date;
    ipAddress?: string;
    userAgent?: string;
    constructor(partial: Partial<AuditLog>);
}
