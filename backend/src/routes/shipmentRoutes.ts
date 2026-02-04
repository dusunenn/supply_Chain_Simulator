import { Router } from 'express';
import { shipmentController } from '../controllers/shipmentController';

const router = Router();

router.get('/', shipmentController.getAll);
router.get('/in-transit', shipmentController.getInTransit);
router.get('/status/:status', shipmentController.getByStatus);
router.get('/edge/:edgeId', shipmentController.getByEdge);
router.get('/:id', shipmentController.getById);
router.post('/', shipmentController.create);
router.patch('/:id/status', shipmentController.updateStatus);
router.delete('/:id', shipmentController.delete);

export default router;
