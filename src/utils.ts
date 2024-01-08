import { FastifyRequest} from "fastify";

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
