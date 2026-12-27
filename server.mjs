// Production server: Express in front of the React Router build.
// Used instead of `react-router-serve` because that one doesn't trust the
// platform's HTTPS proxy: request.url would start with http:// and absolute
// links, redirects and OAuth callbacks would point at plain HTTP.
import { createRequestHandler } from "@react-router/express";
import compression from "compression";
import express from "express";
import morgan from "morgan";

const port = Number(process.env.PORT || 3000);
const app = express();

// Trust X-Forwarded-Proto / -For / -Host from the proxy in front of the app.
app.set("trust proxy", true);
app.disable("x-powered-by");
app.use(compression());

// Hashed build assets never change: cache them for a year.
app.use("/assets", express.static("build/client/assets", { immutable: true, maxAge: "1y" }));
app.use(express.static("build/client", { maxAge: "1h" }));
app.use(morgan("tiny"));

app.all("*splat", createRequestHandler({ build: await import("./build/server/index.js") }));

const server = app.listen(port, "0.0.0.0", () => console.log(`listening on :${port}`));

// Stop taking new connections on SIGTERM and exit once open requests finish.
for (const signal of ["SIGTERM", "SIGINT"]) {
  process.on(signal, () => server.close(() => process.exit(0)));
}
