const express = require('express');
const router = express.Router();
const managerController = require('../controllers/managerController');
const auth = require('../middleware/auth');

router.use(auth);

router.post('/', managerController.createManager);

router.get('/', managerController.getAllManagers);

router.get('/search', managerController.searchManagers);

router.get('/paginate', managerController.paginateManagers);

router.post('/delete-multiple', managerController.deleteMultipleManagers);

router.delete('/:id', managerController.deleteManager);
router.put('/:id', managerController.updateManager);

module.exports = router;
