"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const massIntentionController_1 = require("../controllers/massIntentionController");
const auth_1 = require("../middleware/auth");
const router = (0, express_1.Router)();
// Apply authentication middleware to all routes
router.use(auth_1.authenticateToken);
// Get all mass intentions
router.get('/', massIntentionController_1.MassIntentionController.getAllIntentions);
// Get a specific mass intention
router.get('/:id', massIntentionController_1.MassIntentionController.getIntention);
// Update mass intention status
router.patch('/:id/status', massIntentionController_1.MassIntentionController.updateStatus);
// Update mass intention date
router.patch('/:id/date', massIntentionController_1.MassIntentionController.updateDate);
exports.default = router;
