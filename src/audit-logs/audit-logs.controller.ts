import { Controller, Get, Param, UseGuards, Request } from '@nestjs/common';
import { AuditLogService } from './audit-logs.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import type { AuthenticatedRequest } from '../auth/interfaces/authenticated-request.interface';

@Controller('audit-logs')
@UseGuards(JwtAuthGuard)
export class AuditLogController {
  constructor(private readonly auditLogService: AuditLogService) {}

  @Get()
  findAll(@Request() req: AuthenticatedRequest) {
    return this.auditLogService.findByOrganization(req.user.organizationId);
  }

  @Get(':entityType/:entityId')
  findByEntity(
    @Param('entityType') entityType: string,
    @Param('entityId') entityId: string,
    @Request() req: AuthenticatedRequest,
  ) {
    return this.auditLogService.findByEntity(
      entityType,
      entityId,
      req.user.organizationId,
    );
  }
}
