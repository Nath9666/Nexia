import express, { Application } from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import { config } from "./config/environment";
import { errorHandler } from "./middlewares/errorHandler";
import { notFoundHandler } from "./middlewares/notFoundHandler";
import { rateLimiter } from "./middlewares/rateLimiter";

// Routes
import authRoutes from "./routes/auth.routes";
import userRoutes from "./routes/user.routes";
import mediaRoutes from "./routes/media.routes";
import trackingRoutes from "./routes/tracking.routes";
import statsRoutes from "./routes/stats.routes";
import recommendationRoutes from "./routes/recommendation.routes";
import searchRoutes from "./routes/search.routes";

const app: Application = express();

// ===========================================
// SECURITY MIDDLEWARES
// ===========================================
app.use(helmet());
app.use(
    cors({
        origin: config.corsOrigins,
        credentials: true,
    })
);
app.use(rateLimiter);

// ===========================================
// PARSING MIDDLEWARES
// ===========================================
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true }));

// ===========================================
// LOGGING
// ===========================================
if (config.nodeEnv !== "test") {
    app.use(morgan("combined"));
}

// ===========================================
// HEALTH CHECK
// ===========================================
app.get("/health", (req, res) => {
    res.status(200).json({
        status: "ok",
        timestamp: new Date().toISOString(),
        service: "nexia-api",
    });
});

// ===========================================
// API ROUTES
// ===========================================
const API_PREFIX = "/api/v1";

app.use(`${API_PREFIX}/auth`, authRoutes);
app.use(`${API_PREFIX}/users`, userRoutes);
app.use(`${API_PREFIX}/media`, mediaRoutes);
app.use(`${API_PREFIX}/tracking`, trackingRoutes);
app.use(`${API_PREFIX}/stats`, statsRoutes);
app.use(`${API_PREFIX}/recommendations`, recommendationRoutes);
app.use(`${API_PREFIX}/search`, searchRoutes);

// ===========================================
// ERROR HANDLING
// ===========================================
app.use(notFoundHandler);
app.use(errorHandler);

export default app;
