import express from 'express';
const route = express.Router();

import { getAllrecod , createNewRecod, readRecodById, updateRecordId, deleteRecordId} from '../controllers/crudController.js';


route.get('/',getAllrecod)


route.post('/create', createNewRecod)


route.get('/read/:id', readRecodById);

route.post('/update/:id', updateRecordId);

route.get('/delte/:id', deleteRecordId)



export default route