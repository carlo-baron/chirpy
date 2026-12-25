import express, { type Express } from 'express';
import { handlerReadiness } from './api/readiness.js';
import { middlewareLogResponse } from './middlewares/logResponse.js';
import { handlerMetrics, handlerResetMetrics } from './api/metrics.js';
import { middlewareMetricsInc } from './middlewares/metricIncrement.js';
import { handlerValidateChirp } from './api/validateChirp.js';
import { errorHandler } from './middlewares/errorHandler.js';

const app: Express = express();

app.use(express.json());
app.use(middlewareLogResponse);
app.use('/app', middlewareMetricsInc);

app.use("/app", express.static("./src/app"));
app.get("/api/healthz", handlerReadiness);
app.get("/admin/metrics", handlerMetrics);
app.post("/admin/reset", handlerResetMetrics);
app.post("/api/validate_chirp", handlerValidateChirp);

app.use(errorHandler);

app.listen(8080);
