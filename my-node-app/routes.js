// Router
// Incoming requests from users will be routed to the appropriate controller

'use strict';

import express from 'express';  // creates express router and imports package
const router = express.Router();

// Imports
import start from './controllers/start.js';  
import dashboard from './controllers/dashboard.js'; 
import about from './controllers/about.js'; 

router.get('/', start.createView);
router.get('/dashboard', dashboard.createView);  // connects router to controller
router.get('/about', about.createView); 

router.get('/error', (request, response) => response.status(404).end('Page not found.'));

export default router;
