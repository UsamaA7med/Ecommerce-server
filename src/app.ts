import express, {Request, Response, NextFunction } from 'express';
import dotenv from 'dotenv';
import TError from './types/error.type';
import userRoutes from './routes/user.routes';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;


app.use(express.json());

app.use("/api/user",userRoutes)

app.use((error:TError,req: Request, res: Response, next: NextFunction) => {
  res.status(error.statusCode||500).json({ message: error.message||"Something went wrong", status: error.status|| "error" });
})

app.get("/", (req: Request, res: Response, next: NextFunction) => {
  res.send("Hello World!");
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

export default app;
