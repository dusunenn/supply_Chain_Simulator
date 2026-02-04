import { Request, Response } from 'express';
export declare const analyticsController: {
    getDashboardStats(req: Request, res: Response): Promise<void>;
    getSupplyChainPaths(req: Request, res: Response): Promise<void>;
    calculatePathLeadTime(req: Request, res: Response): Promise<Response<any, Record<string, any>> | undefined>;
    getBottlenecks(req: Request, res: Response): Promise<void>;
    getInventorySummary(req: Request, res: Response): Promise<void>;
    getShipmentTimeline(req: Request, res: Response): Promise<void>;
};
//# sourceMappingURL=analyticsController.d.ts.map