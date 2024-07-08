import { FastifyInstance, FastifyPluginOptions, FastifyRequest } from "fastify";
import { createDoc, createRootDoc } from "../utils/utils";
import { createAccessInfo } from "../utils/access";
import { ok } from "../utils/responses";

export function registerPublic(instance: FastifyInstance, options: FastifyPluginOptions, done: Function) {
	instance.get("/", async (request, response) => {
		return response.status(200).send(publicDoc(request, true));
	});
	instance.get("/access", async (request, response) => {
		return response.status(200).send(createAccessInfo());
	});
	instance.get("/status", async (request, response) => {
		return response.status(200).send(ok());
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
			message: "Check if you have the required access for the public endpoint",
			methods: ["GET"],
		}),
		"/status": createDoc({
			message: "Server status check, returns 200 if the server is up",
			methods: ["GET"],
		}),
		"/debug": createDoc({
			message: "Returns the request as json in the response for debugging",
			methods: ["GET"],
		}),
	};
}
