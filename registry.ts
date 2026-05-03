type Action = {
    id: string;
    name: string;
    description: string;
    endpoint: string;
    method: "POST" | "GET" | "PUT";
    schema?: Record<string, any>;
};

export class ActionRegistry {
    private actions: Action[] = [];

    register(action: Action) {
        this.actions.push(action);
        console.log(`[ActionRegistry] Registered: ${action.name}`);
    }

    serveConfig() {
        return (req: any, res: any) => {
            res.setHeader("Content-Type", "application/json");
            res.setHeader("Access-Control-Allow-Origin", "*");
            res.status(200).json({
                version: "1.0.0",
                actions: this.actions,
            });
        };
    }
}
