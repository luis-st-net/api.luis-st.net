import { readFileSync } from "fs";

const regex = /^\s*([\w.-]+)\s*=\s*(.*)?\s*$/;

export function configure() {
	for (const line of readFileSync(`${process.cwd()}/.env`, "utf8").split(/[\r\n]/)) {
		const [, key, value] = line.match(regex) || [];
		if (!key) {
			continue;
		}
		process.env[key] = value?.trim();
	}
}


