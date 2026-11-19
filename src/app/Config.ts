import "dotenv/config";

class Config {
    private requireEnv(name: string): string {
        const value: string | undefined = process.env[name];
        if (!value) {
            throw new Error(`Missing environment variable: ${name}`);
        }
        return value;
    };

    public readonly discord = {
        secret: this.requireEnv("DISCORD_BOT_SECRET")
    }

    public readonly lhm = {
        mainPC: this.requireEnv("LHM_MAIN_PC"),
        streamPC: ""
    };

    public readonly obs = {
        host: process.env.OBS_HOST ?? "127.0.0.1",
        port: Number(process.env.OBS_PORT ?? 4455),
        password: this.requireEnv("OBS_PASSWORD")
    };

    public readonly twitch = {
        broadcaster: {
            channel: this.requireEnv("TWITCH_BROADCASTER_CHANNEL"),
            id: this.requireEnv("TWITCH_BROADCASTER_ID"),
            clientId: this.requireEnv("TWITCH_BROADCASTER_CLIENT_ID"),
            clientSecret: this.requireEnv("TWITCH_BROADCASTER_CLIENT_SECRET"),
            accessToken: this.requireEnv("TWITCH_BROADCASTER_ACCESS_TOKEN"),
            refreshToken: this.requireEnv("TWITCH_BROADCASTER_REFRESH_TOKEN")
        },
        bot: {
            id: this.requireEnv("TWITCH_BOT_ID"),
            clientId: this.requireEnv("TWITCH_BOT_CLIENT_ID"),
            accessToken: this.requireEnv("TWITCH_BOT_ACCESS_TOKEN")
        }
    };
}

export default new Config();