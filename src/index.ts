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
