const express = require('express');
const router = express.Router();
const serviceController = require('../controllers/servicesController');
const { authMiddleware, requireAdminorProvider } = require('../middleware/authMiddleware');

router.post('/', authMiddleware, requireAdminorProvider, serviceController.createService);  // No :id
router.put('/:id', authMiddleware, requireAdminorProvider, serviceController.updateService);
router.delete('/:id', authMiddleware, requireAdminorProvider, serviceController.deleteService);

router.get('/', serviceController.getAllServices);
router.get('/:id', serviceController.getServiceById);

module.exports = router;
