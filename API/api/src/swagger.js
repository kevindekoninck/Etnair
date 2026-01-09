import swaggerJSDoc from "swagger-jsdoc";

const options = {
  components: {
    securitySchemes: {
      cookieAuth: {
        type: "apiKey",
        in: "cookie",
        name: "token",
      },
    },
  },
  definition: {
    openapi: "3.0.0",
    info: {
      title: "ETNAir API",
      version: "1.0.0",
      description: "Documentation de l'API ETNAir",
    },
    servers: [
      {
        url: "https://api.etnair.harrmos.com",
        description: "Production",
      },
      {
        url: "http://localhost:3000",
        description: "Local",
      },
    ],
  },
  apis: ["./src/routes/*.js"],
};

export const swaggerSpec = swaggerJSDoc(options);
