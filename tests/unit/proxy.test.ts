import { describe, expect, it } from "vitest";
import { NextRequest } from "next/server";
import { proxy } from "@/proxy";

function request(url: string, host: string) {
  return new NextRequest(url, { headers: { host } });
}

describe("proxy", () => {
  it("permanently redirects www to the bare domain, keeping path and query", () => {
    const res = proxy(
      request("https://www.cozygifting.com/occasions/birthday?sort=newest", "www.cozygifting.com"),
    );
    expect(res.status).toBe(301);
    expect(res.headers.get("location")).toBe("https://cozygifting.com/occasions/birthday?sort=newest");
  });

  it("leaves the bare domain alone", () => {
    const res = proxy(request("https://cozygifting.com/", "cozygifting.com"));
    expect(res.headers.get("location")).toBeNull();
    expect(res.status).toBe(200);
  });

  it("still answers unknown listing slugs with a 404", () => {
    const res = proxy(request("https://cozygifting.com/occasions/not-a-real-one", "cozygifting.com"));
    expect(res.status).toBe(404);
  });

  it("passes deeper paths through", () => {
    const res = proxy(request("https://cozygifting.com/collections/a/b", "cozygifting.com"));
    expect(res.status).toBe(200);
  });
});
