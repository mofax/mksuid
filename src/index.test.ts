import ksuid, { parse } from "./index";
import { describe, it, expect } from "bun:test";

describe("ksuid tests", () => {
	it("generates valid ids", () => {
		let id = ksuid();
		console.log(id);
		expect(typeof id).toBe("string");
		expect(id.length).toBe(28);
	});

	it("generates ids with specific dates", () => {
		let date = new Date();
		let id = ksuid(date);
		console.log(id);
		let obj = parse(id);
		let objTime = new Date(obj.time);
		expect(date.getTime()).toBe(objTime.getTime());
	});

	it("sorts lexicographically by timestamp (issue #11)", () => {
		const earlier = ksuid(new Date("2026-04-05T12:00:04.000Z"));
		const later = ksuid(new Date("2026-04-05T12:00:05.000Z"));
		expect(earlier < later).toBe(true);

		// Consecutive milliseconds must also sort in timestamp order,
		// regardless of the random payload.
		const base = Date.UTC(2026, 3, 5, 12, 0, 0);
		let previous = ksuid(new Date(base));
		for (let offset = 1; offset <= 100; offset++) {
			const next = ksuid(new Date(base + offset));
			expect(previous < next).toBe(true);
			previous = next;
		}
	});
});
