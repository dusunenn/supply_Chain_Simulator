"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const productController_1 = require("../controllers/productController");
const router = (0, express_1.Router)();
router.get('/', productController_1.productController.getAll);
router.get('/:id', productController_1.productController.getById);
router.get('/:id/tree', productController_1.productController.getProductTree);
router.get('/:id/bom', productController_1.productController.getBomItems);
router.post('/', productController_1.productController.create);
router.put('/:id', productController_1.productController.update);
router.delete('/:id', productController_1.productController.delete);
// BOM routes
router.post('/bom', productController_1.productController.addBomItem);
router.put('/bom/:id', productController_1.productController.updateBomItem);
router.delete('/bom/:id', productController_1.productController.deleteBomItem);
exports.default = router;
//# sourceMappingURL=productRoutes.js.map