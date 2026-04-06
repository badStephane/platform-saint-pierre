"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const massIntentions_1 = __importDefault(require("./massIntentions"));
const payments_1 = __importDefault(require("./payments"));
const auth_1 = __importDefault(require("./auth"));
const massIntentionController_1 = require("../controllers/massIntentionController");
const router = (0, express_1.Router)();
// Public routes
router.use('/auth', auth_1.default);
router.use('/payments', payments_1.default);
router.post('/mass-intentions', massIntentionController_1.MassIntentionController.createIntention);
// Protected routes
router.use('/mass-intentions', massIntentions_1.default);
exports.default = router;
