import app from "./app";
import { config } from "./config/environment";
import { logger } from "./utils/logger";
import { prisma } from "./config/database";

const startServer = async (): Promise<void> => {
    try {
        // Test database connection
        await prisma.$connect();
        logger.info("✅ Database connected successfully");

        // Start server
        app.listen(config.port, () => {
            logger.info(`🚀 Nexia server running on port ${config.port}`);
            logger.info(`📍 Environment: ${config.nodeEnv}`);
        });
    } catch (error) {
        logger.error("❌ Failed to start server:", error);
        process.exit(1);
    }
};

// Graceful shutdown
process.on("SIGINT", async () => {
    logger.info("🛑 Shutting down gracefully...");
    await prisma.$disconnect();
    process.exit(0);
});

process.on("SIGTERM", async () => {
    logger.info("🛑 Shutting down gracefully...");
    await prisma.$disconnect();
    process.exit(0);
});

startServer();
