import { FastifyRequest } from "fastify";
import { createDoc, createRootDoc } from "../utils";
import { internalDoc } from "./internal";
import { publicDoc } from "./public";

export function root(request: FastifyRequest): object {
	return {
		"/": createRootDoc(true),
		"/internal": internalDoc(request),
		"/public": publicDoc(request),
	};
}
