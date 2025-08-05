"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.OrganizationsService = void 0;
const common_1 = require("@nestjs/common");
const uuid_1 = require("uuid");
const organization_entity_1 = require("./entities/organization.entity");
let OrganizationsService = class OrganizationsService {
    organizations = [];
    create(createOrganizationDto) {
        const newOrganization = new organization_entity_1.Organization({
            id: (0, uuid_1.v4)(),
            name: createOrganizationDto.name,
            description: createOrganizationDto.description,
            createdAt: new Date(),
            updatedAt: new Date(),
        });
        this.organizations.push(newOrganization);
        return Promise.resolve(newOrganization);
    }
    findById(id) {
        return Promise.resolve(this.organizations.find((org) => org.id === id));
    }
    findAll() {
        return Promise.resolve(this.organizations.map((org) => new organization_entity_1.Organization(org)));
    }
    update(id, updateData) {
        const orgIndex = this.organizations.findIndex((org) => org.id === id);
        if (orgIndex === -1) {
            throw new common_1.NotFoundException('Organization not found');
        }
        const updatedOrganization = {
            ...this.organizations[orgIndex],
            ...updateData,
            updatedAt: new Date(),
        };
        this.organizations[orgIndex] = updatedOrganization;
        return Promise.resolve(new organization_entity_1.Organization(updatedOrganization));
    }
    remove(id) {
        const orgIndex = this.organizations.findIndex((org) => org.id === id);
        if (orgIndex === -1) {
            throw new common_1.NotFoundException('Organization not found');
        }
        this.organizations.splice(orgIndex, 1);
        return Promise.resolve();
    }
};
exports.OrganizationsService = OrganizationsService;
exports.OrganizationsService = OrganizationsService = __decorate([
    (0, common_1.Injectable)()
], OrganizationsService);
//# sourceMappingURL=organizations.service.js.map