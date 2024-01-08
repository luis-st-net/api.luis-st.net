import { FastifyInstance, FastifyPluginOptions, FastifyRequest } from "fastify";
import { createRootDoc, createDoc, hasInternalAccess } from "../utils";

export function registerPublic(instance: FastifyInstance, options: FastifyPluginOptions, done: Function) {
	instance.get("/", async (request, response) => {
		return response.status(200).send(publicInfo(request, true));
	});
	instance.get("/access", async (request, response) => {
		return response.status(200).send({
			access: true,
			message: "Full access",
		});
	});
	instance.get("/status", async (request, response) => {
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
			},
		});
	});
	done();
}
