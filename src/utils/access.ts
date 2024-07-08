import { FastifyRequest } from "fastify";
import { getIp } from "./utils";
import * as process from "process";

export interface AccessInfo {
	access: boolean;
	type: AccessType;
	message: string;
}

export enum AccessType {
	FULL = "full",
	LIMITED = "limited",
	NONE = "none",
}

export function hasInternalAccess(request: FastifyRequest): boolean {
	return process.env.MODE === "dev" || getIp(request) === process.env.IPv4 || getIp(request) === process.env.IPv6;
}

export function createAccessInfo(access: boolean = true, type: AccessType = AccessType.FULL, message: string = "Full access"): AccessInfo {
	return {
		access: access,
		type: type,
		message: message,
	};
}

export function createNoAccessInfo(message: string = "No access"): AccessInfo {
	return createAccessInfo(false, AccessType.NONE, message);
}
