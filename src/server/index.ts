import express from 'express'
import { subscribe } from '@/server/handlers';
import path from "path";
import cors from 'cors';
import logger from './lib/logger';

const app = express();

app.use(logger);
app.use(express.json())
app.use(cors({
    origin: "*"
}))


app.post("/subscribe-price-drop", subscribe);

app.use('/assets', express.static(path.join(process.cwd(), 'dist/assets'), {
    setHeaders: (res) => {
        res.setHeader('Cache-Control', 'public, max-age=3600');
        res.setHeader('Access-Control-Allow-Origin', '*');
    }
}));

app.get('/embed/price-drop.html', (_, res) => {
    res.sendFile(path.join(process.cwd(), 'dist/assets/price-drop.html'));
});



const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
})