export enum AuditAction {
  CREATE = 'CREATE',
  UPDATE = 'UPDATE',
  DELETE = 'DELETE',
}

export class AuditLog {
  id: string;
  entityType: string; // 'CONTACT', 'NOTE', etc.
  entityId: string;
  organizationId: string;
  action: AuditAction;
  oldValues?: Record<string, any>;
  newValues?: Record<string, any>;
  changedFields?: string[];
  performedBy: string; // User ID who performed the action
  performedAt: Date;
  ipAddress?: string;
  userAgent?: string;

  constructor(partial: Partial<AuditLog>) {
    Object.assign(this, partial);
  }
}
