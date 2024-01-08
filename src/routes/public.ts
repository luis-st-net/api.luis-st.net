import { FastifyInstance, FastifyPluginOptions, FastifyRequest } from "fastify";
import { createRootDoc, createDoc, hasInternalAccess } from "../utils";

export function registerPublic(instance: FastifyInstance, options: FastifyPluginOptions, done: Function) {
	instance.get("/", async (request, response) => {
		return response.status(200).send(publicDoc(request, true));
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

export function publicDoc(request: FastifyRequest, routeOnly: boolean = false): object {
	return {
		"/": createRootDoc(routeOnly),
		"/access": createDoc({
			methods: ["GET"],
			usage: "Check if you have public access",
		}),
		"/status": createDoc({
			methods: ["GET"],
			usage: "Server status check, returns 200 if the server is up",
		}),
		"/debug": createDoc({
			methods: ["GET"],
			usage: "Returns the request as json in the response for debugging",
		}),
	};
}
