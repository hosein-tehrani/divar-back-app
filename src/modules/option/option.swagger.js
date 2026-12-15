/**
 * @swagger
 * tags:
 *  name: Option
 *  description: Option module and routes
 */

/**
 * @swagger
 * components:
 *  schemas:
 *      createOption:
 *          type: object
 *          required:
 *              -   title
 *              -   key
 *              -   type
 *              -   category
 *          properties:
 *              title:
 *                  type: string
 *              key:
 *                  type: string
 *              type:
 *                  type: string
 *                  enum:
 *                      -   number
 *                      -   string
 *                      -   array
 *                      -   boolean
 *              guide:
 *                  type: string
 *              required:
 *                  type: boolean
 *              list:
 *                  type: array
 *                  items:
 *                      type: string
 *              category:
 *                  type: string
 *      updateOption:
 *          type: object
 *          properties:
 *              title:
 *                  type: string
 *              key:
 *                  type: string
 *              type:
 *                  type: string
 *                  enum:
 *                      -   number
 *                      -   string
 *                      -   array
 *                      -   boolean
 *              guide:
 *                  type: string
 *              required:
 *                  type: boolean
 *              list:
 *                  type: array
 *                  items:
 *                      type: string
 *              category:
 *                  type: string
 *
 */
/**
 * @swagger
 *
 * /option:
 *  post:
 *      summary: create new option
 *      tags:
 *          -   Option
 *      requestBody:
 *          content:
 *              application/x-www-form-urlencoded:
 *                  schema:
 *                      $ref: '#/components/schemas/createOption'
 *              application/json:
 *                  schema:
 *                      $ref: '#/components/schemas/createOption'
 *      responses:
 *          201:
 *              description: created
 */
/**
 * @swagger
 *
 * /option/{id}:
 *  put:
 *      summary: update option
 *      tags:
 *          -   Option
 *      parameters:
 *          -   in: path
 *              name: id
 *              type: string
 *      requestBody:
 *          content:
 *              application/x-www-form-urlencoded:
 *                  schema:
 *                      $ref: '#/components/schemas/updateOption'
 *              application/json:
 *                  schema:
 *                      $ref: '#/components/schemas/updateOption'
 *      responses:
 *          200:
 *              description: updated
 */
/**
 * @swagger
 *
 * /option:
 *  get:
 *      summary: get all options
 *      tags:
 *          -   Option
 *      responses:
 *          200:
 *              description: success
 */
/**
 * @swagger
 *
 * /option/{id}:
 *  get:
 *      summary: get option by id
 *      tags:
 *          -   Option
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
 * /option/by-category/{categoryId}:
 *  get:
 *      summary: get all options of a category
 *      tags:
 *          -   Option
 *      parameters:
 *          -   in: path
 *              name: categoryId
 *              type: string
 *      responses:
 *          200:
 *              description: success
 */
/**
 * @swagger
 *
 * /option/by-category-slug/{slug}:
 *  get:
 *      summary: get all options of a category by slug
 *      tags:
 *          -   Option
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
 * /option/{id}:
 *  delete:
 *      summary: delete option by id
 *      tags:
 *          -   Option
 *      parameters:
 *          -   in: path
 *              name: id
 *              type: string
 *      responses:
 *          200:
 *              description: delete successfully
 */
