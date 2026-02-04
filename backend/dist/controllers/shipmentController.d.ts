import { Request, Response } from 'express';
export declare const shipmentController: {
    getAll(req: Request, res: Response): Promise<void>;
    getById(req: Request, res: Response): Promise<Response<any, Record<string, any>> | undefined>;
    create(req: Request, res: Response): Promise<Response<any, Record<string, any>> | undefined>;
    updateStatus(req: Request, res: Response): Promise<Response<any, Record<string, any>> | undefined>;
    delete(req: Request, res: Response): Promise<void>;
    getByEdge(req: Request, res: Response): Promise<void>;
    getByStatus(req: Request, res: Response): Promise<Response<any, Record<string, any>> | undefined>;
    getInTransit(req: Request, res: Response): Promise<void>;
};
//# sourceMappingURL=shipmentController.d.ts.map