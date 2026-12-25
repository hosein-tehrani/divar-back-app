/**
 * @swagger
 * tags:
 *  name: Post
 *  description: advertisements categories modules and routes
 */

/**
 * @swagger
 * components:
 *  schemas:
 *      createPost:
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
 * /post:
 *  post:
 *      summary: create new post
 *      tags:
 *          -   Post
 *      requestBody:
 *          content:
 *              application/x-www-form-urlencoded:
 *                  schema:
 *                      $ref: '#/components/schemas/createPost'
 *              application/json:
 *                  schema:
 *                      $ref: '#/components/schemas/createPost'
 *      responses:
 *          201:
 *              description: created
 */
/**
 * @swagger
 *
 * /post/my:
 *  get:
 *      summary: get all of users posts
 *      tags:
 *          -   Post
 *      responses:
 *          200:
 *              description: success
 */

/**
 * @swagger
 *
 * /post/{id}:
 *  delete:
 *      summary: delete a post by all its options by id
 *      tags:
 *          -   Post
 *      parameters:
 *          -   in: path
 *              name: id
 *              type: string
 *      responses:
 *          200:
 *              description: delete successfully
 */