import { Request, Response } from 'express';
export declare const productController: {
    getAll(req: Request, res: Response): Promise<void>;
    getById(req: Request, res: Response): Promise<Response<any, Record<string, any>> | undefined>;
    create(req: Request, res: Response): Promise<Response<any, Record<string, any>> | undefined>;
    update(req: Request, res: Response): Promise<Response<any, Record<string, any>> | undefined>;
    delete(req: Request, res: Response): Promise<void>;
    getProductTree(req: Request, res: Response): Promise<void>;
    addBomItem(req: Request, res: Response): Promise<Response<any, Record<string, any>> | undefined>;
    updateBomItem(req: Request, res: Response): Promise<Response<any, Record<string, any>> | undefined>;
    deleteBomItem(req: Request, res: Response): Promise<void>;
    getBomItems(req: Request, res: Response): Promise<void>;
};
//# sourceMappingURL=productController.d.ts.map