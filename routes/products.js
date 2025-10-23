const multer = require('multer');
const express = require("express");
const upload = require('../app/middleware/upload.middleware');
const router = express.Router();


const ProductController = require("../app/controller/products.controller");
const ProductValidator = require("../app/validator/products.validator");
const AuthMiddleware = require("../app/middleware/auth.middleware");

/**
 * @openapi
 * /products:
 *  get:
 *     tags:
 *     - Product
 *     summary: Get all Product
 *     security:
 *	     - bearerAuth: []
 *     responses:
 *      200:
 *        description: Success
 *      404:
 *        description: Not Found
 *      500:
 *        description: Server Error
 */
router.get("/products", AuthMiddleware, ProductController.index);

/**
 * @openapi
 * /product:
 *  post:
 *     tags:
 *     - Product
 *     summary: Add Product
 *     security:
 *	     - bearerAuth: []
 *     requestBody:
 *      required: true
 *      content:
 *         application/json:
 *           schema:
 *            type: object
 *            required:
 *              - product_name
 *              - image
 *              - price
 *              - stock
 *              - category_id
 *            properties:
 *              product_name:
 *               type: string
 *              image:
 *               type: string
 *              price:
 *               type: integer
 *              stock:
 *               type: integer
 *              category_id:
 *               type: integer
 *     responses:
 *      200:
 *        description: Success
 *      400:
 *        description: Bad Request
 *      422:
 *        description: Unprocessable Entity
 *      500:
 *        description: Server Error
 */
router.post("/product", AuthMiddleware, upload.single('image'), ProductValidator.store, ProductController.store);

/**
 * @openapi
 * /product/{id}:
 *  get:
 *     tags:
 *     - Product
 *     summary: Get Product
 *     security:
 *	     - bearerAuth: []
 *     parameters:
 *     - name: id
 *       in: path
 *       description: The unique id of the product
 *       required: true
 *     responses:
 *      200:
 *        description: Success
 *      404:
 *        description: Not Found
 *      500:
 *        description: Server Error
 */
router.get("/product/:id", AuthMiddleware, ProductController.show);

/**
 * @openapi
 * /product/{id}:
 *  put:
 *     tags:
 *     - Product
 *     summary: Update Product
 *     security:
 *	     - bearerAuth: []
 *     parameters:
 *     - name: id
 *       in: path
 *       description: The unique id of the product
 *       required: true
 *     requestBody:
 *      required: true
 *      content:
 *         application/json:
 *           schema:
 *            type: object
 *            required:
 *              - product_name
 *              - image
 *              - price
 *              - stock
 *              - category_id
 *            properties:
 *              product_name:
 *               type: string
 *              image:
 *               type: string
 *              price:
 *               type: integer
 *              stock:
 *               type: integer
 *              category_id:
 *               type: integer
 *     responses:
 *      200:
 *        description: Success
 *      400:
 *        description: Bad Request
 *      422:
 *        description: Unprocessable Entity
 *      500:
 *        description: Server Error
 */
router.put("/product/:id", AuthMiddleware, ProductValidator.update, ProductController.update);

/**
 * @openapi
 * /product/{id}:
 *  delete:
 *     tags:
 *     - Product
 *     summary: Delete Product
 *     security:
 *	     - bearerAuth: []
 *     parameters:
 *     - name: id
 *       in: path
 *       description: The unique id of the product
 *       required: true
 *     responses:
 *      200:
 *        description: Success
 *      404:
 *        description: Not Found
 *      500:
 *        description: Server Error
 */
router.delete("/product/:id", AuthMiddleware, ProductController.destroy);

module.exports = router;
