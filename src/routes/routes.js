import { Router } from "express";
import conection from "../database/database.js";

const router = Router();

router.get('/', async (req, res) => {
	res.json({msg: 'API teste rodando'});
});

export default router
