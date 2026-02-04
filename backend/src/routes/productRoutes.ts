import { Router } from 'express';
import { productController } from '../controllers/productController';

const router = Router();

router.get('/', productController.getAll);
router.get('/:id', productController.getById);
router.get('/:id/tree', productController.getProductTree);
router.get('/:id/bom', productController.getBomItems);
router.post('/', productController.create);
router.put('/:id', productController.update);
router.delete('/:id', productController.delete);

// BOM routes
router.post('/bom', productController.addBomItem);
router.put('/bom/:id', productController.updateBomItem);
router.delete('/bom/:id', productController.deleteBomItem);

export default router;
