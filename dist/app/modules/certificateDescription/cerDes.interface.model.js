"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CertificateDescription = void 0;
const mongoose_1 = require("mongoose");
const certificateDescriptionSchema = new mongoose_1.Schema({
    description: {
        type: String,
        required: true,
    },
});
exports.CertificateDescription = (0, mongoose_1.model)('CertificateDescription', certificateDescriptionSchema);
