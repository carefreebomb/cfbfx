import { LibreHardwareMonitor } from "../integrations/LibreHardwareMonitor.js";
import { OBSSocket } from "./OBSSocket.js";
import { TwitchClient } from "../twitch/TwitchClient.js";
import { WebServer } from "./WebServer.js";
import { Util } from "../util/Util.js";
import logger from "./Logger.js";
import config from "./Config.js";

export default class CFBFX {
    //private webserver: WebServer;
    //private obs: OBSSocket;
    private twitch: TwitchClient;
    private lhm: LibreHardwareMonitor;
    
    constructor() {
        logger.asciiBanner();
        //this.webserver = new WebServer();
        //this.obs = new OBSSocket();
        this.twitch = new TwitchClient();
        this.lhm = new LibreHardwareMonitor(config.lhm.mainPC);
        this.startup();
    }

    private async startup(): Promise<void> {
        const metrics = await this.lhm.fetchMetrics();
        logger.log(`CPU: ${metrics.cpu.usage} % : ${metrics.cpu.temperature} C`);
        logger.log(`GPU: ${metrics.gpu.usage} % : ${metrics.gpu.temperature} C`);
        logger.log(`RAM: ${metrics.ram.used} GB / ${metrics.ram.total} GB`);
    }
}