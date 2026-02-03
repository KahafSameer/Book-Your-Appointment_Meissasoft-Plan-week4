const express = require("express");
const router = express.Router();
const {
    createSlot,
    getSlots,
    getSlotById,
    updateSlot,
    deleteSlot,
} = require("../controllers/slotController");
const { authenticate } = require("../middleware/authMiddleware");
const { requireAdmin } = require("../middleware/adminMiddleware");

// GET /slots - public (list slots)
router.get("/", getSlots);
// GET /slots/:id - public
router.get("/:id", getSlotById);
// POST /slots - admin only
router.post("/", authenticate, requireAdmin, createSlot);
// PUT /slots/:id - admin only
router.put("/:id", authenticate, requireAdmin, updateSlot);
// DELETE /slots/:id - admin only
router.delete("/:id", authenticate, requireAdmin, deleteSlot);

module.exports = router;
