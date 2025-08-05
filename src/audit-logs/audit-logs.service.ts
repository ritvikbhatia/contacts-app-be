import { Injectable } from '@nestjs/common';
import { v4 as uuidv4 } from 'uuid';
import { AuditLog, AuditAction } from './entities/audit-log.entity';

@Injectable()
export class AuditLogService {
  private auditLogs: AuditLog[] = [];

  createLog(
    entityType: string,
    entityId: string,
    organizationId: string,
    action: AuditAction,
    performedBy: string,
    oldValues?: Record<string, any>,
    newValues?: Record<string, any>,
    ipAddress?: string,
    userAgent?: string,
  ): Promise<AuditLog> {
    const changedFields = this.getChangedFields(oldValues, newValues);

    const auditLog = new AuditLog({
      id: uuidv4(),
      entityType,
      entityId,
      organizationId,
      action,
      oldValues,
      newValues,
      changedFields,
      performedBy,
      performedAt: new Date(),
      ipAddress,
      userAgent,
    });

    this.auditLogs.push(auditLog);
    return Promise.resolve(auditLog);
  }

  findByEntity(
    entityType: string,
    entityId: string,
    organizationId: string,
  ): Promise<AuditLog[]> {
    return Promise.resolve(
      this.auditLogs.filter(
        (log) =>
          log.entityType === entityType &&
          log.entityId === entityId &&
          log.organizationId === organizationId,
      ),
    );
  }

  findByOrganization(organizationId: string): Promise<AuditLog[]> {
    return Promise.resolve(
      this.auditLogs.filter((log) => log.organizationId === organizationId),
    );
  }

  private getChangedFields(
    oldValues?: Record<string, any>,
    newValues?: Record<string, any>,
  ): string[] {
    if (!oldValues || !newValues) {
      return [];
    }

    const changedFields: string[] = [];
    const allKeys = new Set([
      ...Object.keys(oldValues),
      ...Object.keys(newValues),
    ]);

    for (const key of allKeys) {
      if (oldValues[key] !== newValues[key]) {
        changedFields.push(key);
      }
    }

    return changedFields;
  }
}
