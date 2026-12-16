import * as github from "@pulumi/github";
import * as pulumi from "@pulumi/pulumi";
import { provider } from "../../github/provider.js";

/**
 * Credentials for the flexisoft-bot GitHub App, shared with every repo so
 * workflows can mint short-lived tokens with actions/create-github-app-token.
 *
 * The client ID is not secret, but it is an organization secret rather than a
 * variable: the token that manages the organization may write secrets, not
 * variables.
 */
const config = new pulumi.Config("flexisoft-bot");

new github.ActionsOrganizationSecret(
	"flexisoft-bot-client-id",
	{
		secretName: "FLEXISOFT_BOT_CLIENT_ID",
		visibility: "all",
		plaintextValue: config.require("client-id"),
	},
	{ provider },
);

new github.ActionsOrganizationSecret(
	"flexisoft-bot-private-key",
	{
		secretName: "FLEXISOFT_BOT_PRIVATE_KEY",
		visibility: "all",
		plaintextValue: config.requireSecret("private-key"),
	},
	{ provider },
);
