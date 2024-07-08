import { existsSync, readFileSync } from "fs";

const regex = /^\s*([\w.-]+)\s*=\s*(.*)?\s*$/;

export function configure() {
	const file = `${process.cwd()}/.env`;
	if (!existsSync(file)) {
		console.warn(`No .env file found at ${file} (can be ignored in production)`);
		return;
	}
	for (const line of readFileSync(file, "utf8").split(/[\r\n]/)) {
		const [, key, value] = line.match(regex) || [];
		if (!key) {
			continue;
		}
		process.env[key] = value?.trim();
	}
}
