import { FastifyRequest } from "fastify";

export interface RoutesDoc {
	methods: Array<string>;
	message: string;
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

export function createRootDoc(routeOnly: boolean): object {
	return {
		usage: `${routeOnly ? "This routes documentation" : "Documentation for the sub-routes"}`,
		methods: "GET",
	};
}

export function createDoc(doc: RoutesDoc): object {
	return {
		message: doc.message,
		methods: doc.methods.toString(),
	};
}
