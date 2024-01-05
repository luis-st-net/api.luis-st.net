import { FastifyRequest} from "fastify";

export function getIp(request: FastifyRequest): string {
	return (request.headers["X-Real-IP"] || request.ip) as string;
}
