"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const inventoryController_1 = require("../controllers/inventoryController");
const router = (0, express_1.Router)();
router.get('/', inventoryController_1.inventoryController.getAll);
router.get('/low-stock', inventoryController_1.inventoryController.getLowStock);
router.get('/node/:nodeId', inventoryController_1.inventoryController.getByNode);
router.get('/product/:productId', inventoryController_1.inventoryController.getByProduct);
router.post('/', inventoryController_1.inventoryController.upsert);
router.post('/adjust', inventoryController_1.inventoryController.adjust);
router.post('/transfer', inventoryController_1.inventoryController.transfer);
router.delete('/:id', inventoryController_1.inventoryController.delete);
exports.default = router;
//# sourceMappingURL=inventoryRoutes.js.map