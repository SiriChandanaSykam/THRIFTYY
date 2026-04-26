const express = require('express');
const router = express.Router();
const {
  getClothes,
  getClothById,
  createCloth,
  updateCloth,
  deleteCloth,
} = require('../controllers/clothController');
const { protect, adminOnly } = require('../middleware/auth');

router.get('/', getClothes);
router.get('/:id', getClothById);
router.post('/', protect, adminOnly, createCloth);
router.put('/:id', protect, adminOnly, updateCloth);
router.delete('/:id', protect, adminOnly, deleteCloth);

module.exports = router;
