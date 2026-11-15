import type { HardwareNode, SystemMetrics } from "../types/LibreHardwareMonitor.js";

export class LibreHardwareMonitor {
    private readonly url: string;

    constructor(url: string) {
        this.url = `http://${url}/data.json`;
        this.fetchMetrics();
    }

    public async fetchMetrics(): Promise<SystemMetrics> {
        const response: Response = await fetch(this.url);
        if (!response.ok) { throw new Error(`${response.status}`); }

        const root: HardwareNode = await response.json() as HardwareNode;
        const sensors: Map<string, string> = new Map<string, string>();
        this.collectSensors(root, sensors);
        
        const getValue = (sensorId: string): number | null => {
            const value: string | undefined = sensors.get(sensorId);
            if (value === undefined) { return null; }
            const parsed: number = Number.parseFloat(value);
            return Number.isFinite(parsed) ? parsed : null;
        }

        const ramUsed: number | null = getValue("/ram/data/0");
        const ramAvailable: number | null = getValue("/ram/data/1");
        const ramTotal: number | null = ramUsed !== null && ramAvailable !== null 
            ? ramUsed + ramAvailable : null;

        return {
            cpu: {
                usage: getValue("/intelcpu/0/load/0"),
                temperature: getValue("/intelcpu/0/temperature/0")
            },
            gpu: {
                usage: getValue("/gpu-nvidia/0/load/0"),
                temperature: getValue("/gpu-nvidia/0/temperature/0")
            },
            ram: {
                used: ramUsed,
                total: ramTotal
            }
        }
    }

    private collectSensors(node: HardwareNode, sensors: Map<string, string>): void {
        if (node.SensorId) {
            sensors.set(node.SensorId, node.Value);
        }
        for (const child of node.Children) {
            this.collectSensors(child, sensors);
        }
    }
}