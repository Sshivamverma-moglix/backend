import express from 'express';
import employeeRouter from './routes/employee.route.js'
import dotenv from 'dotenv'

dotenv.config()

const port = process.env.PORT || 8000;


const app = express();
app.use(express.json())

app.use('/api/employees', employeeRouter)


app.listen(port, () => console.log(`app started on port : ${port}`))
