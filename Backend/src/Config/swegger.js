import swaggerUi from "swagger-ui-express";
import swaggerJsdoc from "swagger-jsdoc";

const options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "Educational Management System API",
      version: "1.0.0",
      description: "Complete API documentation for managing syllabus, question papers, answer sheets, and users"
    },
    servers: [
      {
        url: "http://localhost:5000",
      },
    ],
 components: {
      securitySchemes: {
        bearerAuth: {
          type: "http",
          scheme: "bearer",
          bearerFormat: "JWT",
        },
      },
    },

    security: [
      {
        bearerAuth: [],
      },
    ],
  },

apis: ["./src/routes/*.js", "./src/routes/**/*.js"]
};

const swaggerSpec = swaggerJsdoc(options);
// console.log(swaggerSpec.paths);
export { swaggerUi, swaggerSpec };