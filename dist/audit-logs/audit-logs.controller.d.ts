import { AuditLogService } from './audit-logs.service';
import type { AuthenticatedRequest } from '../auth/interfaces/authenticated-request.interface';
export declare class AuditLogController {
    private readonly auditLogService;
    constructor(auditLogService: AuditLogService);
    findAll(req: AuthenticatedRequest): Promise<import("./entities/audit-log.entity").AuditLog[]>;
    findByEntity(entityType: string, entityId: string, req: AuthenticatedRequest): Promise<import("./entities/audit-log.entity").AuditLog[]>;
}
