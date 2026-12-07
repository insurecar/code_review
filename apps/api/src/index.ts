import { app } from "./app.js";
import { environment } from "./config.js";

const server = app.listen(
  environment.API_PORT,
  environment.API_HOST,
  () => {
    console.log(
      `Git Review API: http://${environment.API_HOST}:${environment.API_PORT}`,
    );
  },
);

server.on("error", (error) => {
  console.error("Could not start Git Review API:", error);
  process.exit(1);
});

for (const signal of ["SIGINT", "SIGTERM"] as const) {
  process.once(signal, () => {
    server.close(() => process.exit(0));
    setTimeout(() => process.exit(1), 10_000).unref();
  });
}
