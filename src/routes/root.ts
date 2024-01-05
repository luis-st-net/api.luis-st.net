export function root() {
	return {
		"/": "[GET] - This routes documentation",
		"/internal": {
			"/health": "[GET] - Health check, returns 200 if the server is up",
			"/debug": "[GET] - Returns the request as json in the response for debugging",
			"/status": "[GET] - Server information's like uptime, cpu, memory, etc",
		},
	};
}
