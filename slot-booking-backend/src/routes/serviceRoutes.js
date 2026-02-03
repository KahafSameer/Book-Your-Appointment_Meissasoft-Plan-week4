const express = require("express");
const router = express.Router();
const {
    createService,
    getServices,
    getServiceById,
    updateService,
    deleteService,
} = require("../controllers/serviceController");
const { authenticate } = require("../middleware/authMiddleware");
const { requireAdmin } = require("../middleware/adminMiddleware");

// GET /services - public (list services)
router.get("/", getServices);
// GET /services/:id - public
router.get("/:id", getServiceById);
// POST /services - admin only
router.post("/", authenticate, requireAdmin, createService);
// PUT /services/:id - admin only
router.put("/:id", authenticate, requireAdmin, updateService);
// DELETE /services/:id - admin only
router.delete("/:id", authenticate, requireAdmin, deleteService);

module.exports = router;
