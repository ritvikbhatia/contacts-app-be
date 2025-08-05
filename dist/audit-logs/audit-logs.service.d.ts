import { AuditLog, AuditAction } from './entities/audit-log.entity';
export declare class AuditLogService {
    private auditLogs;
    createLog(entityType: string, entityId: string, organizationId: string, action: AuditAction, performedBy: string, oldValues?: Record<string, any>, newValues?: Record<string, any>, ipAddress?: string, userAgent?: string): Promise<AuditLog>;
    findByEntity(entityType: string, entityId: string, organizationId: string): Promise<AuditLog[]>;
    findByOrganization(organizationId: string): Promise<AuditLog[]>;
    private getChangedFields;
}
