import fastify from "fastify";
import { configure } from "./environment";

configure();

const server = fastify({
	logger: true,
	return503OnClosing: true,
	caseSensitive: false,
	trustProxy: true,
});

server.register(import("@fastify/cors"), {
	origin: (origin, callback) => {
		if (process.env.MODE === "dev") {
			return callback(null, true);
		}
		if (origin) {
			
			let host = new URL(origin).hostname;
			if (host === "127.0.0.1") {
				return callback(null, true);
			}
		}
		return callback(null, false);
	},
});

server.register(import("@fastify/rate-limit"), {
	max: (request, key) => {
		return process.env.MODE === "dev" ? 1 : 120;
	},
	ban: 10,
	timeWindow: 1000 * 60,
	nameSpace: "Rate-Limit-",
	keyGenerator: (request) => {
		return (request.headers["X-Real-IP"] || request.ip) as string;
	},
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
	return response.status(200).send({});
});

server.register((instance, options, done) => {
	instance.get("/health", async (request, response) => {
		return response.status(200).send({ ok: true });
	});
	instance.get("/debug", async (request, response) => {
		return response.status(200).send({
			headers: request.headers,
			query: request.query,
			body: request.body,
		});
	});
	instance.get("/status", async (request, response) => {
		return response.status(200).send({
			upTime: process.uptime(),
			platform: process.platform,
			arch: process.arch,
			cpu: process.cpuUsage(),
			memory: process.memoryUsage(),
		});
	});
	done();
}, { prefix: "/internal" });

const settings = {
	port: Number(process.env.PORT) || 3000,
	host: process.env.HOST || "127.0.0.1",
};
server.listen(settings, (error, address) => {
	if (error) {
		console.error(error);
		process.exit(1);
	}
	console.log(`Server listening at ${address}`);
});
