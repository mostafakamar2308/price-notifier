import { Request, Response } from 'express';
import { subscribeSchema } from '@/server/validation';
import { random, delay } from '@/server/lib/delay';
import { memory } from '@/server/lib/memory';

async function subscribe(req: Request, res: Response) {
    const result = subscribeSchema.safeParse(req.body);

    if (!result.success) {
        const hasEmailError = result.error.issues.some((issue) => issue.path.includes('email'));

        if (hasEmailError)
            return res.status(400).json({ ok: false, error: "invalid_email" });


        return res.status(400).json({ ok: false, error: "invalid_input" });
    }

    const delayAmount = random({ min: 800, max: 2800 });
    await delay(delayAmount);

    /**Simulating Random Server Errors */
    if (delayAmount > 2400) return res.status(500).json({ ok: false, error: "server_error" });

    const product = result.data.product;
    const isProductSubscribed = memory.has(product.url);

    if (isProductSubscribed) return res.status(409).json({ ok: false, error: "already_subscribed" });

    memory.set(product.url, {
        url: product.url,
        price: product.price,
        name: product.name
    });
    return res.status(200).json({ ok: true })

};



export { subscribe };