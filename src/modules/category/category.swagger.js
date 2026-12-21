/**
 * @swagger
 * tags:
 *  name: Category
 *  description: advertisements categories modules and routes
 */

/**
 * @swagger
 * components:
 *  schemas:
 *      createCategory:
 *          type: object
 *          required:
 *              -   name
 *              -   icon
 *          properties:
 *              name:
 *                  type: string
 *              icon:
 *                  type: string
 *              slug:
 *                  type: string
 *              parent:
 *                  type: string
 *
 */
/**
 * @swagger
 *
 * /category:
 *  post:
 *      summary: create new category
 *      tags:
 *          -   Category
 *      requestBody:
 *          content:
 *              application/x-www-form-urlencoded:
 *                  schema:
 *                      $ref: '#/components/schemas/createCategory'
 *              application/json:
 *                  schema:
 *                      $ref: '#/components/schemas/createCategory'
 *      responses:
 *          201:
 *              description: created
 */
/**
 * @swagger
 *
 * /category:
 *  get:
 *      summary: get all categories
 *      tags:
 *          -   Category
 *      responses:
 *          200:
 *              description: success
 */
/**
 * @swagger
 *
 * /category/{id}:
 *  get:
 *      summary: get Category by id
 *      tags:
 *          -   Category
 *      parameters:
 *          -   in: path
 *              name: id
 *              type: string
 *      responses:
 *          200:
 *              description: success
 */
/**
 * @swagger
 *
 * /category/findBySlug/{slug}:
 *  get:
 *      summary: get Category by slug
 *      tags:
 *          -   Category
 *      parameters:
 *          -   in: path
 *              name: slug
 *              type: string
 *      responses:
 *          200:
 *              description: success
 */
/**
 * @swagger
 *
 * /category/{id}:
 *  delete:
 *      summary: delete a category by all its options by id
 *      tags:
 *          -   Category
 *      parameters:
 *          -   in: path
 *              name: id
 *              type: string
 *      responses:
 *          200:
 *              description: delete successfully
 */
