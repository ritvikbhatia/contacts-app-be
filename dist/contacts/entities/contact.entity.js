"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Contact = void 0;
class Contact {
    id;
    organizationId;
    firstName;
    lastName;
    email;
    phone;
    company;
    jobTitle;
    address;
    city;
    state;
    zipCode;
    country;
    createdAt;
    updatedAt;
    createdBy;
    updatedBy;
    constructor(partial) {
        Object.assign(this, partial);
    }
    get fullName() {
        return `${this.firstName} ${this.lastName}`.trim();
    }
}
exports.Contact = Contact;
//# sourceMappingURL=contact.entity.js.map