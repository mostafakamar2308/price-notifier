import { email, object, string, url } from "zod";

export const subscribeSchema = object({
    email: email(),
    product: object({
        name: string(),
        price: string(),
        url: url()
    })
})