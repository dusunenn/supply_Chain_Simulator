"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const shipmentController_1 = require("../controllers/shipmentController");
const router = (0, express_1.Router)();
router.get('/', shipmentController_1.shipmentController.getAll);
router.get('/in-transit', shipmentController_1.shipmentController.getInTransit);
router.get('/status/:status', shipmentController_1.shipmentController.getByStatus);
router.get('/edge/:edgeId', shipmentController_1.shipmentController.getByEdge);
router.get('/:id', shipmentController_1.shipmentController.getById);
router.post('/', shipmentController_1.shipmentController.create);
router.patch('/:id/status', shipmentController_1.shipmentController.updateStatus);
router.delete('/:id', shipmentController_1.shipmentController.delete);
exports.default = router;
//# sourceMappingURL=shipmentRoutes.js.map