import { Router } from 'express';
import { inventoryController } from '../controllers/inventoryController';

const router = Router();

router.get('/', inventoryController.getAll);
router.get('/low-stock', inventoryController.getLowStock);
router.get('/node/:nodeId', inventoryController.getByNode);
router.get('/product/:productId', inventoryController.getByProduct);
router.post('/', inventoryController.upsert);
router.post('/adjust', inventoryController.adjust);
router.post('/transfer', inventoryController.transfer);
router.delete('/:id', inventoryController.delete);

export default router;
