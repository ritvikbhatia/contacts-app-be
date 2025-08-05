"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuditLogService = void 0;
const common_1 = require("@nestjs/common");
const uuid_1 = require("uuid");
const audit_log_entity_1 = require("./entities/audit-log.entity");
let AuditLogService = class AuditLogService {
    auditLogs = [];
    createLog(entityType, entityId, organizationId, action, performedBy, oldValues, newValues, ipAddress, userAgent) {
        const changedFields = this.getChangedFields(oldValues, newValues);
        const auditLog = new audit_log_entity_1.AuditLog({
            id: (0, uuid_1.v4)(),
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
    findByEntity(entityType, entityId, organizationId) {
        return Promise.resolve(this.auditLogs.filter((log) => log.entityType === entityType &&
            log.entityId === entityId &&
            log.organizationId === organizationId));
    }
    findByOrganization(organizationId) {
        return Promise.resolve(this.auditLogs.filter((log) => log.organizationId === organizationId));
    }
    getChangedFields(oldValues, newValues) {
        if (!oldValues || !newValues) {
            return [];
        }
        const changedFields = [];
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
};
exports.AuditLogService = AuditLogService;
exports.AuditLogService = AuditLogService = __decorate([
    (0, common_1.Injectable)()
], AuditLogService);
//# sourceMappingURL=audit-logs.service.js.map