import { Request, Response } from 'express';
export declare const inventoryController: {
    getAll(req: Request, res: Response): Promise<void>;
    getByNode(req: Request, res: Response): Promise<void>;
    getByProduct(req: Request, res: Response): Promise<void>;
    upsert(req: Request, res: Response): Promise<Response<any, Record<string, any>> | undefined>;
    adjust(req: Request, res: Response): Promise<Response<any, Record<string, any>> | undefined>;
    transfer(req: Request, res: Response): Promise<Response<any, Record<string, any>> | undefined>;
    delete(req: Request, res: Response): Promise<void>;
    getLowStock(req: Request, res: Response): Promise<void>;
};
//# sourceMappingURL=inventoryController.d.ts.map