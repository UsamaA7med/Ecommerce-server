import { validate } from './../middlewares/validate';
import experss from "express"
import { signUp } from "../controllers/user.controllers"

const userRoutes = experss.Router()

userRoutes.post("/signup",validate(UserCreateInputObjectZodSchema),signUp)

export default userRoutes
