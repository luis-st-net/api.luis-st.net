import fastify from "fastify";
import { configure } from "./environment";

configure();

const server = fastify({
	logger: true,
	return503OnClosing: true,
	caseSensitive: false,
	trustProxy: true,
});

const port = Number(process.env.PORT) || 3000;
server.listen({port: port}, (error, address) => {
	if (error) {
		console.error(error)
		process.exit(1)
	}
	console.log(`Server listening at ${address}`)
});
