import express, { type ErrorRequestHandler } from "express";

export const app = express();

app.disable("x-powered-by");
app.use(express.json({ limit: "1mb" }));

app.get("/api/health", (_request, response) => {
  response.json({ status: "ok", service: "git-review-api" });
});

app.use((_request, response) => {
  response.status(404).json({ error: "Not found" });
});

const handleError: ErrorRequestHandler = (
  error: unknown,
  _request,
  response,
  next,
) => {
  if (response.headersSent) {
    next(error);
    return;
  }

  const status =
    error instanceof Error &&
    "status" in error &&
    typeof error.status === "number" &&
    error.status >= 400 &&
    error.status < 500
      ? error.status
      : 500;

  if (status === 500) {
    console.error(error);
  }

  response.status(status).json({
    error: status === 500 ? "Internal server error" : "Invalid request",
  });
};

app.use(handleError);
