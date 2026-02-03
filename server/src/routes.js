import { Router } from "express";
import { InventoryItem, Order, Shipment } from "./models/index.js";

const router = Router();

router.get("/health", (_req, res) => {
  res.json({ status: "ok" });
});

router.get("/inventory", async (_req, res) => {
  const items = await InventoryItem.findAll({ order: [["createdAt", "DESC"]] });
  res.json(items);
});

router.post("/inventory", async (req, res) => {
  const item = await InventoryItem.create(req.body);
  res.status(201).json(item);
});

router.get("/orders", async (_req, res) => {
  const orders = await Order.findAll({ order: [["createdAt", "DESC"]] });
  res.json(orders);
});

router.post("/orders", async (req, res) => {
  const order = await Order.create(req.body);
  res.status(201).json(order);
});

router.get("/shipments", async (_req, res) => {
  const shipments = await Shipment.findAll({ order: [["createdAt", "DESC"]] });
  res.json(shipments);
});

router.post("/shipments", async (req, res) => {
  const shipment = await Shipment.create(req.body);
  res.status(201).json(shipment);
});

export default router;
