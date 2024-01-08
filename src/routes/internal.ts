import { FastifyInstance, FastifyPluginOptions, FastifyRequest } from "fastify";
import os from "os";

export function registerInternal(instance: FastifyInstance, options: FastifyPluginOptions, done: Function) {
	instance.get("/access", async (request, response) => {
		return response.status(200).send({
			access: hasInternalAccess(request),
			message: hasInternalAccess(request) ? "Full access" : "Internal access only",
		});
	});
	instance.get("/server", async (request, response) => {
		if (!hasInternalAccess(request)) {
			return response.status(403).send({ error: "Forbidden" });
		}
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
