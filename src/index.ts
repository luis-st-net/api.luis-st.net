import Fastify, { FastifyInstance } from "fastify";
import { configure } from "./environment";
import { getIp } from "./utils";
import { root } from "./routes/root";
import { registerInternal } from "./routes/internal";
import { registerPublic } from "./routes/public";
import * as process from "process";

configure();

const server: FastifyInstance = Fastify({
	logger: true,
	return503OnClosing: true,
	caseSensitive: false,
	trustProxy: true,
});

server.register(import("@fastify/cors"), {
	origin: (origin, callback) => {
		return callback(null, process.env.MODE === "dev");
	},
});

server.register(import("@fastify/rate-limit"), {
	max: (request, key) => {
		return process.env.MODE === "dev" ? 1000 : 120;
	},
	ban: 10,
	timeWindow: 1000 * 60,
	nameSpace: "Rate-Limit-",
	keyGenerator: (request) => getIp(request),
	errorResponseBuilder: (request, context) => {
		let message = `Request limit of ${context.max} reached try again in ${context.ttl}`;
		if (context.ban) {
			message = "You are banned from this service";
		}
		return {
			code: context.ban ? 403 : 429,
			error: context.ban ? "Forbidden" : "Too Many Requests",
			message: message,
			expiresIn: context.ttl,
		};
	},
});

server.get("/", async (request, response) => {
	return response.status(200).send(root(request));
});

server.register(registerInternal, { prefix: "/internal" });
server.register(registerPublic, { prefix: "/public" });

const settings = {
	port: Number(process.env.PORT) || 3000,
	host: process.env.HOST || (process.env.MODE === "dev" ? "127.0.0.1" : "0.0.0.0"),
};
server.listen(settings, (error, address) => {
	if (error) {
		console.error(error);
		process.exit(1);
	}
	console.log(`Server listening on ${address}`);
});
