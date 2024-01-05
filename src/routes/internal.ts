import { FastifyInstance, FastifyPluginOptions } from "fastify";
import os from "os";

export function registerInternal(instance: FastifyInstance, options: FastifyPluginOptions, done: Function) {
	instance.get("/health", async (request, response) => {
		return response.status(200).send({ ok: true });
	});
	instance.get("/debug", async (request, response) => {
		return response.status(200).send({
			headers: request.headers,
			query: request.query,
			body: request.body,
			info: {
				hostname: request.hostname,
				method: request.method,
				protocol: request.protocol,
				originalUrl: request.originalUrl,
				ip: request.ips || request.ip,
			}
		});
	});
	instance.get("/status", async (request, response) => {
		return response.status(200).send({
			upTime: os.uptime(),
			platform: os.platform(),
			arch: os.arch(),
			cpu: {
				model: os.cpus()[0].model,
				count: os.cpus().length,
			},
			memory: {
				free: Math.round(os.freemem() / 1024 / 1024) + " MB",
				total: Math.round(os.totalmem() / 1024 / 1024) + " MB",
			},
		});
	});
	done();
}
