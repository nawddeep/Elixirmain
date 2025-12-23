const express = require('express');
const router = express.Router();
const inquiryController = require('../controllers/inquiryController');
const roleCheck = require('../middleware/roleCheck');

// ============================================
// INQUIRY MANAGEMENT
// ============================================
router.get('/inquiries', inquiryController.getAllInquiries);
router.get('/inquiries/export/csv', inquiryController.exportToCSV);
router.get('/inquiries/:id', inquiryController.getInquiryById);
router.put('/inquiries/:id', inquiryController.updateInquiry);
router.delete('/inquiries/:id', roleCheck(['super_admin']), inquiryController.deleteInquiry);
router.post('/inquiries/:id/notes', inquiryController.addNote);

module.exports = router;