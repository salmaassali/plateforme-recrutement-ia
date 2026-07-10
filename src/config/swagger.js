const swaggerJsdoc = require('swagger-jsdoc');
const swaggerUi = require('swagger-ui-express');

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'API Recrutement IA',
      version: '1.0.0',
      description: 'Documentation de l\'API REST pour la plateforme de recrutement',
    },
    servers: [
      {
        url: 'http://localhost:3000',
        description: 'Serveur de développement Local',
      },
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT',
        },
      },
    },
    security: [
      {
        bearerAuth: [],
      },
    ],
  },
  // Les chemins où Swagger va chercher la documentation
  apis: ['./src/modules/**/*.routes.js', './src/app.js'], 
};

const specs = swaggerJsdoc(options);

module.exports = {
  swaggerUi,
  specs,
};
