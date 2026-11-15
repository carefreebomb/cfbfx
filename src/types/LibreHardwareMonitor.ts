export interface HardwareNode {
    id: number;
    Text: string;
    Min: string;
    Value: string;
    Max: string;
    ImageURL: string;
    HardwareId?: string;
    SensorId: string;
    Type?: string;
    RawMin?: string;
    RawValue?: string;
    RawMax?: string;
    Children: HardwareNode[];
}

export interface SystemMetrics {
    cpu: {
        usage: number | null;
        temperature: number | null;
    };
    gpu: {
        usage: number | null;
        temperature: number | null;
    }
    ram: {
        used: number | null;
        total: number | null;
    }
}