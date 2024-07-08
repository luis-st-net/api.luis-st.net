import { FastifyInstance, FastifyPluginOptions, FastifyRequest } from "fastify";
import { createDoc, createRootDoc } from "../utils/utils";
import { createAccessInfo, createNoAccessInfo, hasInternalAccess } from "../utils/access";
import { forbidden } from "../utils/responses";
import * as os from "os";

export function registerInternal(instance: FastifyInstance, options: FastifyPluginOptions, done: Function) {
	instance.get("/", async (request, response) => {
		return response.status(200).send(internalDoc(request, true));
	});
	instance.get("/access", async (request, response) => {
		return response.status(200).send(hasInternalAccess(request) ? createAccessInfo() : createNoAccessInfo("Internal access only"));
	});
	instance.get("/server", async (request, response) => {
		if (!hasInternalAccess(request)) {
			return response.status(403).send(forbidden());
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

export function internalDoc(request: FastifyRequest, routeOnly: boolean = false): object {
	let info = {
		"/": createRootDoc(routeOnly),
		"/access": createDoc({
			message: "Check if you have the required access for the internal endpoint",
			methods: ["GET"],
		}),
		"/server": createDoc({
			message: "Information about the server",
			methods: ["GET"],
		}),
	} as Partial<object>;
	if (!hasInternalAccess(request)) {
		delete info["/server"];
	}
	return info;
}
