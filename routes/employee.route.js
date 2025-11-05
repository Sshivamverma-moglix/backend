import { Router } from "express";
import { getEmployee, getEmployees, addEmployee, editEmployee, removeEmployee } from "../controllers/employee.controller.js";

const router = Router();


router.get('', getEmployees);
router.post('/add', addEmployee);
router.get('/:id', getEmployee);
router.put('/:id', editEmployee);
router.delete('/:id', removeEmployee);


export default router;

