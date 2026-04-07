"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
require("reflect-metadata");
const express_1 = __importDefault(require("express"));
const database_1 = require("./config/database");
const User_1 = require("./entity/User");
// Extend Request for user
// interface CustomRequest extends Request {
//   user?: { id: number };
// }
const app = (0, express_1.default)();
const PORT = 3000;
app.use(express_1.default.json());
// Test route
app.get('/', (req, res) => {
    res.send('Server is running 🚀');
});
// Get users from DB
app.get('/users', async (req, res) => {
    const repo = database_1.AppDataSource.getRepository(User_1.User);
    const users = await repo.find();
    res.json(users);
});
// Create user
app.post('/users', async (req, res) => {
    const repo = database_1.AppDataSource.getRepository(User_1.User);
    const user = repo.create(req.body);
    await repo.save(user);
    res.json(user);
});
// Error middleware
app.use((err, req, res, next) => {
    console.error(err);
    res.status(500).json({ message: 'Internal Server Error' });
});
// Start server AFTER DB connect
database_1.AppDataSource.initialize()
    .then(() => {
    console.log('DB Connected ✅');
    app.listen(PORT, () => {
        console.log(`Server running on http://localhost:${PORT}`);
    });
})
    .catch((err) => {
    console.error('DB Error ❌', err);
});
//# sourceMappingURL=server.js.map