import * as github from "@pulumi/github";
import { appAuth, owner } from "./config.js";

export const provider = new github.Provider("github", {
	appAuth,
	owner,
});
