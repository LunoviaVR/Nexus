import { expect, it } from "vitest";
import { useAuth } from "@/stores/auth";
import { applyLogin } from "./session";

it("signs a blocked account out and raises the popup", () => {
  applyLogin({ kind: "twoFactor", methods: ["totp"] });
  applyLogin({ kind: "blocked" });
  expect(useAuth.getState()).toMatchObject({ phase: "loggedOut", user: null, blocked: true });
});
