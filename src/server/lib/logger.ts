import { Request, Response, NextFunction } from 'express';

const logger = (req: Request, res: Response, next: NextFunction) => {
    const start = Date.now();

    res.on('finish', () => {
        const duration = Date.now() - start;

        const method = req.method;
        const path = req.originalUrl;
        const status = res.statusCode;

        console.log(`${method} ${path} ${status} ${duration}ms`);
    });

    next();
};

export default logger;