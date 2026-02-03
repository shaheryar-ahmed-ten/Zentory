import { DataTypes } from "sequelize";
import sequelize from "../config/database.js";

const InventoryItem = sequelize.define("InventoryItem", {
  name: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  sku: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true,
  },
  quantity: {
    type: DataTypes.INTEGER,
    allowNull: false,
    defaultValue: 0,
  },
});

const Order = sequelize.define("Order", {
  customerName: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  totalAmount: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false,
    defaultValue: 0,
  },
  paymentStatus: {
    type: DataTypes.ENUM("pending", "paid"),
    allowNull: false,
    defaultValue: "pending",
  },
});

const Shipment = sequelize.define("Shipment", {
  orderNumber: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  status: {
    type: DataTypes.ENUM("preparing", "shipped", "delivered"),
    allowNull: false,
    defaultValue: "preparing",
  },
});

export { sequelize, InventoryItem, Order, Shipment };
