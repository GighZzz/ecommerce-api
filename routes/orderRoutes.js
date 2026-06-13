const express = require("express");
const router = express.Router();
const {
  createOrder,
  getMyOrders,
  getOrderById,
  getAllOrders,
  updateOrderStatus,
  ordersCountByStatus,
  topSpenders
} = require("../controllers/orderController");
const { protect, adminOnly } = require("../middleware/auth");

router.use(protect);

router.post("/", createOrder);
router.get("/my", getMyOrders);
router.get("/stats/count-by-status", adminOnly, ordersCountByStatus);
router.get("/stats/top-spenders", adminOnly, topSpenders);
router.get("/", adminOnly, getAllOrders);
router.get("/:id", getOrderById);
router.patch("/:id/status", adminOnly, updateOrderStatus);

module.exports = router;
