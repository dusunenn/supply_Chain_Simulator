import { Router } from 'express';
import { edgeController } from '../controllers/edgeController';

const router = Router();

router.get('/', edgeController.getAll);
router.get('/node/:nodeId', edgeController.getByNode);
router.get('/:id', edgeController.getById);
router.post('/', edgeController.create);
router.put('/:id', edgeController.update);
router.delete('/:id', edgeController.delete);

export default router;
