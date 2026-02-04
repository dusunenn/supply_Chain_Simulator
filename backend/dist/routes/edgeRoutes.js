"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const edgeController_1 = require("../controllers/edgeController");
const router = (0, express_1.Router)();
router.get('/', edgeController_1.edgeController.getAll);
router.get('/node/:nodeId', edgeController_1.edgeController.getByNode);
router.get('/:id', edgeController_1.edgeController.getById);
router.post('/', edgeController_1.edgeController.create);
router.put('/:id', edgeController_1.edgeController.update);
router.delete('/:id', edgeController_1.edgeController.delete);
exports.default = router;
//# sourceMappingURL=edgeRoutes.js.map