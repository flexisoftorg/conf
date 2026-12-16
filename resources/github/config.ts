import * as pulumi from "@pulumi/pulumi";

const config = new pulumi.Config("github");
const botConfig = new pulumi.Config("flexisoft-bot");

export const owner = config.require("owner");
export const appAuth = {
	id: botConfig.require("app-id"),
	installationId: botConfig.require("installation-id"),
	pemFile: botConfig.requireSecret("private-key"),
};
