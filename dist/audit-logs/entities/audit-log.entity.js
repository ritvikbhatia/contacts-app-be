"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuditLog = exports.AuditAction = void 0;
var AuditAction;
(function (AuditAction) {
    AuditAction["CREATE"] = "CREATE";
    AuditAction["UPDATE"] = "UPDATE";
    AuditAction["DELETE"] = "DELETE";
})(AuditAction || (exports.AuditAction = AuditAction = {}));
class AuditLog {
    id;
    entityType;
    entityId;
    organizationId;
    action;
    oldValues;
    newValues;
    changedFields;
    performedBy;
    performedAt;
    ipAddress;
    userAgent;
    constructor(partial) {
        Object.assign(this, partial);
    }
}
exports.AuditLog = AuditLog;
//# sourceMappingURL=audit-log.entity.js.map