const express = require('express');
const router = express.Router();
const serviceController = require('../controllers/servicesController');
const { authMiddleware, requireAdmin } = require('../middleware/authMiddleware');

router.post('/', authMiddleware, requireAdmin, serviceController.createService);
router.put('/:id', authMiddleware, requireAdmin, serviceController.updateService);
router.delete('/:id', authMiddleware, requireAdmin, serviceController.deleteService);

router.get('/', serviceController.getAllServices);
router.get('/:id', serviceController.getServiceById);

module.exports = router;
