"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const core_1 = require("@nestjs/core");
const swagger_1 = require("@nestjs/swagger");
const app_module_1 = require("./app.module");
async function bootstrap() {
    const app = await core_1.NestFactory.create(app_module_1.AppModule);
    // Enable CORS for frontend
    app.enableCors({
        origin: 'http://localhost:5173',
        credentials: true,
    });
    // Swagger Configuration
    const config = new swagger_1.DocumentBuilder()
        .setTitle('E-Commerce API')
        .setDescription('Complete e-commerce API documentation with full product management, orders, authentication, and cart operations.')
        .setVersion('1.0.0')
        .addBearerAuth({ type: 'http', scheme: 'bearer', bearerFormat: 'JWT' }, 'access-token')
        .addTag('Products', 'Product management endpoints - view, create, update, and delete products')
        .addTag('Orders', 'Order management endpoints - create, retrieve, and track orders')
        .addTag('Users', 'User management endpoints - registration, profile, and user data')
        .addTag('Auth', 'Authentication endpoints - login, logout, and token management')
        .addTag('Cart', 'Shopping cart endpoints - manage cart items and checkout')
        .build();
    const document = swagger_1.SwaggerModule.createDocument(app, config);
    swagger_1.SwaggerModule.setup('api/docs', app, document);
    const PORT = process.env.PORT || 3000;
    await app.listen(PORT);
    console.log(`\n✅ Server running on http://localhost:${PORT}`);
    console.log(`📚 Swagger API Docs: http://localhost:${PORT}/api/docs\n`);
}
bootstrap();
