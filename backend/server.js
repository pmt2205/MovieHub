import express from "express";
import cors from "cors";
import 'dotenv/config';
import cookieParser from "cookie-parser";
import connectDB from './config/mongodb.js'
import authRouter from './routes/authRoute.js'
import movieRoute from './routes/movieRoute.js';
import cinemaRoute from './routes/cinemaRoute.js'
import showtimeRoute from './routes/showtimeRoute.js'
import bookingRoute from './routes/bookingRoute.js'
import paymentRoute from './routes/paymentRoute.js'
import reviewRoute from './routes/reviewRoute.js'
import path from "path";
import { fileURLToPath } from "url";
import passport from "./config/passport.js";
import session from "express-session";

const app = express();
const port = process.env.PORT || 4000;
connectDB();

const allowedOrigins = ['http://localhost:5173']

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use(express.json());
app.use(cookieParser());
app.use(cors({origin: allowedOrigins, credentials: true}))
app.use('/public', express.static(path.join(__dirname, 'public')));

app.use(session({ secret: "secret", resave: false, saveUninitialized: true }));
app.use(passport.initialize());
app.use(passport.session());


app.use('/auth', authRouter)
app.use('/', movieRoute)
app.use('/', cinemaRoute)
app.use('/', showtimeRoute)
app.use('/', bookingRoute)
app.use('/', paymentRoute)
app.use('/', reviewRoute)



app.listen(port, "0.0.0.0", () => console.log(`Server started on PORT: ${port}`));
