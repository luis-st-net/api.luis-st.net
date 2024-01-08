import { FastifyRequest } from "fastify";
import * as process from "process";

export interface Doc {
	methods: Array<string>;
	usage: string;
}

export function getIp(request: FastifyRequest): string {
	if (request.headers["X-Real-IP"]) {
		return request.headers["X-Real-IP"] as string;
	}
	let ips = request.ips;
	if (ips && ips.length > 0) {
		return ips[ips.length - 1];
	}
	return request.ip;
}

export function hasInternalAccess(request: FastifyRequest): boolean {
	return process.env.MODE === "dev" || getIp(request) === process.env.IPv4 || getIp(request) === process.env.IPv6;
}

export function createRootDoc(routeOnly: boolean): object {
	return {
		methods: ["GET"],
		usage: `${routeOnly ? "This routes documentation" : "Documentation for the sub-routes"}`,
	};
}

export function createDoc(doc: Doc): object {
	return {
		methods: doc.methods,
		usage: doc.usage,
	};
}
