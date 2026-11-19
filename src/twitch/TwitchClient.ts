import { StaticAuthProvider } from "@twurple/auth";
import { ApiClient } from "@twurple/api";
import { EventSubWsListener } from "@twurple/eventsub-ws";
import config from "./../app/Config.js";
import logger from "./../app/Logger.js";
import type { EventSubChannelChatMessageEvent, EventSubChannelRedemptionAddEvent } from "@twurple/eventsub-base";

export class TwitchClient {
    private api: ApiClient;
    private botApi: ApiClient;
    private eventSub: EventSubWsListener;

    constructor() {
        const broadcasterAuth = new StaticAuthProvider(
            config.twitch.broadcaster.clientId,
            config.twitch.broadcaster.accessToken
        );
        this.api = new ApiClient({ authProvider: broadcasterAuth });

        const botAuth = new StaticAuthProvider(
            config.twitch.bot.clientId,
            config.twitch.bot.accessToken
        );
        this.botApi = new ApiClient({ authProvider: botAuth });

        this.eventSub = new EventSubWsListener({ apiClient: this.api });
        this.connectEventSub();
    }

    private async connectEventSub(): Promise<void> {
        this.eventSub.start();

        this.eventSub.onChannelChatMessage(
            config.twitch.broadcaster.id,
            config.twitch.broadcaster.id,
            (msg: EventSubChannelChatMessageEvent) => {
                logger.twitch(`[CHAT] ${msg.chatterDisplayName}: ${msg.messageText}`);
            }
        );

        this.eventSub.onChannelRedemptionAdd(
            config.twitch.broadcaster.id,
            (redeem: EventSubChannelRedemptionAddEvent) => {
                logger.twitch(`[REDEEM] ${redeem.userDisplayName} redeemed ${redeem.rewardTitle} for ${redeem.rewardCost} channel points.`);
            }
        );
    }

    public async sayAsBroadcaster(message: string): Promise<void> {
        const broadcaster = await this.api.users.getAuthenticatedUser(config.twitch.broadcaster.id);
        await this.api.asUser(broadcaster.id, (ctx) =>
            ctx.chat.sendChatMessage(config.twitch.broadcaster.id, message)
        );
    }

    public async sayAsBot(message: string): Promise<void> {
        const bot = await this.botApi.users.getAuthenticatedUser(config.twitch.bot.id);
        await this.botApi.asUser(bot.id, (ctx) => 
            ctx.chat.sendChatMessage(config.twitch.broadcaster.id, message)
        );
    }
}