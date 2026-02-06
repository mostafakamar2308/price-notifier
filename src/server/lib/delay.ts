
type Range = { min: number; max: number }
export const random = ({ min, max }: Range) => {
    return Math.random() * (max - min) + min;
}

export const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));
