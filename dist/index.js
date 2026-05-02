import express from "express";
const app = express();
app.use(express.json());
app.get('/', (req, res) => {
    res.send('API Fashion sudah jalan! 🚀');
});
const port = 4000;
app.listen(port, () => {
    console.log(`⚡️ Server is running on port ${port}`);
});
//# sourceMappingURL=index.js.map