import Fastify, { FastifyInstance } from "fastify";
import { configure } from "./utils/environment";
import { getIp } from "./utils/utils";
import { forbidden, notFound, tooManyRequests } from "./utils/responses";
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
	ignoreTrailingSlash: true,
});
const IP_REGEX = /((^\s*((([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5]))\s*$)|(^\s*((([0-9a-f]{1,4}:){7}([0-9a-f]{1,4}|:))|(([0-9a-f]{1,4}:){6}(:[0-9a-f]{1,4}|((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3})|:))|(([0-9a-f]{1,4}:){5}(((:[0-9a-f]{1,4}){1,2})|:((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3})|:))|(([0-9a-f]{1,4}:){4}(((:[0-9a-f]{1,4}){1,3})|((:[0-9a-f]{1,4})?:((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3}))|:))|(([0-9a-f]{1,4}:){3}(((:[0-9a-f]{1,4}){1,4})|((:[0-9a-f]{1,4}){0,2}:((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3}))|:))|(([0-9a-f]{1,4}:){2}(((:[0-9a-f]{1,4}){1,5})|((:[0-9a-f]{1,4}){0,3}:((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3}))|:))|(([0-9a-f]{1,4}:){1}(((:[0-9a-f]{1,4}){1,6})|((:[0-9a-f]{1,4}){0,4}:((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3}))|:))|(:(((:[0-9a-f]{1,4}){1,7})|((:[0-9a-f]{1,4}){0,5}:((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3}))|:)))(%.+)?\s*$))/gi;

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
	keyGenerator: (request) => getIp(request),
	errorResponseBuilder: (request, context) => {
		if (context.ban) {
			return forbidden("You are banned from this service");
		}
		return tooManyRequests(`Request limit of ${context.max} reached try again in ${context.ttl}`, context.ttl);
	},
});

server.setNotFoundHandler(async (request, response) => {
	return response.status(404).send(notFound());
});
server.addHook("preHandler", async (request, response) => {
	let nginx = request.headers["x-nginx-proxy"] as string;
	if (nginx !== "true") {
	
	}
	let nginxIp = request.headers["x-real-ip"] as string; // requires nginx proxy header
	if (!IP_REGEX.test(nginxIp)) {
	
	}
	request.headers["x-validation-successful"] = "true";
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
