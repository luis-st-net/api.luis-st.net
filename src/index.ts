import fastify from "fastify";
import { configure } from "./environment";

configure();

const server = fastify({
	logger: true,
	return503OnClosing: true,
	caseSensitive: false,
	trustProxy: true,
});

const settings = {
	port: Number(process.env.PORT) || 3000,
	host: process.env.HOST || "127.0.0.1",
};
server.listen(settings, (error, address) => {
	if (error) {
		console.error(error);
		process.exit(1);
	}
	console.log(`Server listening at ${address}`);
});
