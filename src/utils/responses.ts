export function ok(message: string = "OK"): object {
	return {
		code: 200,
		ok: true,
		message: message,
	};
}

export function forbidden(message: string = "You do not have access to this resource"): object {
	return {
		code: 403,
		error: "Forbidden",
		message: message,
	};
}

export function notFound(message: string = "The requested resource was not found"): object {
	return {
		code: 404,
		error: "Not found",
		message: message,
	};
}

export function tooManyRequests(message: string = "Request limit reached", expiresIn: number): object {
	return {
		code: 429,
		error: "Too Many Requests",
		message: message,
		expiresIn: expiresIn,
	};
}
