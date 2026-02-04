"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const nodeController_1 = require("../controllers/nodeController");
const router = (0, express_1.Router)();
router.get('/', nodeController_1.nodeController.getAll);
router.get('/type/:type', nodeController_1.nodeController.getByType);
router.get('/:id', nodeController_1.nodeController.getById);
router.post('/', nodeController_1.nodeController.create);
router.put('/:id', nodeController_1.nodeController.update);
router.delete('/:id', nodeController_1.nodeController.delete);
exports.default = router;
//# sourceMappingURL=nodeRoutes.js.map