import { Router } from "express";
import {
  addToCart,
  getCart,
  removeFromCart,
  updateCartItem,
} from "../controllers/cart.controller";
import { verifyUserToken } from "../middleware/jwt";

const cartRouter = Router();

cartRouter.post("/add", verifyUserToken, addToCart);
cartRouter.put("/update/:productId", verifyUserToken, updateCartItem);
cartRouter.delete("/remove/:productId", verifyUserToken, removeFromCart);
cartRouter.get("/", verifyUserToken, getCart);
export default cartRouter;
