const Inquiry = require('../models/Inquiry');
const { validationResult } = require('express-validator');
const sendEmail = require('../utils/sendEmail');
const Papa = require('papaparse');

// @desc    Create new inquiry
// @route   POST /api/inquiries/inquiry
// @access  Public
exports.createInquiry = async (req, res, next) => {
    try {
        // Validation
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({
                success: false,
                errors: errors.array()
            });
        }

        const { name, phone, email, course, message, requestCallback, callbackTime, brand, utmParams } = req.body;

        // Check for duplicate (same phone/email in last 24 hours)
        const oneDayAgo = new Date(Date.now() - 24 * 60 * 60 * 1000);
        const existingInquiry = await Inquiry.findOne({
            $or: [{ phone }, { email }],
            createdAt: { $gte: oneDayAgo }
        });

        if (existingInquiry) {
            return res.status(400).json({
                success: false,
                message: 'An inquiry with this phone/email was already submitted in the last 24 hours'
            });
        }

        // Create inquiry
        const inquiry = await Inquiry.create({
            name,
            phone,
            email,
            course,
            message,
            requestCallback,
            callbackTime,
            brand,
            utmParams: utmParams || {},
            source: 'website'
        });

        // Send confirmation email to user
        if (email) {
            try {
                await sendEmail({
                    to: email,
                    subject: 'Thank you for your inquiry - Elixir Education',
                    html: `
                        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
                            <h2 style="color: #2563eb;">Hello ${name},</h2>
                            <p>Thank you for your interest in ${brand === 'institute' ? 'Elixir Institute' : 'Elixir School'}!</p>
                            <p>We have received your inquiry for the <strong>${course.toUpperCase()}</strong> program.</p>
                            <div style="background-color: #f3f4f6; padding: 20px; border-radius: 8px; margin: 20px 0;">
                                <h3 style="margin-top: 0;">Your Inquiry Details:</h3>
                                <p><strong>Name:</strong> ${name}</p>
                                <p><strong>Phone:</strong> ${phone}</p>
                                <p><strong>Course:</strong> ${course.toUpperCase()}</p>
                                ${message ? `<p><strong>Message:</strong> ${message}</p>` : ''}
                                ${requestCallback ? `<p><strong>Callback Time:</strong> ${callbackTime}</p>` : ''}
                            </div>
                            <p>Our team will contact you within 24 hours.</p>
                            <br>
                            <p>Best regards,<br>Elixir Education Team</p>
                        </div>
                    `
                });
            } catch (emailError) {
                console.error('Failed to send confirmation email:', emailError);
            }
        }

        // Send notification email to admin
        try {
            await sendEmail({
                to: process.env.ADMIN_EMAIL,
                subject: `New Inquiry - ${brand.toUpperCase()} - ${course.toUpperCase()}`,
                html: `
                    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
                        <h3 style="color: #dc2626;">New Inquiry Received</h3>
                        <div style="background-color: #f9fafb; padding: 20px; border-radius: 8px;">
                            <p><strong>Name:</strong> ${name}</p>
                            <p><strong>Phone:</strong> ${phone}</p>
                            <p><strong>Email:</strong> ${email || 'Not provided'}</p>
                            <p><strong>Course:</strong> ${course.toUpperCase()}</p>
                            <p><strong>Brand:</strong> ${brand.toUpperCase()}</p>
                            <p><strong>Message:</strong> ${message || 'None'}</p>
                            <p><strong>Callback Requested:</strong> ${requestCallback ? 'Yes (' + callbackTime + ')' : 'No'}</p>
                            <p><strong>Time:</strong> ${new Date().toLocaleString()}</p>
                        </div>
                    </div>
                `
            });
        } catch (emailError) {
            console.error('Failed to send admin notification:', emailError);
        }

        res.status(201).json({
            success: true,
            message: 'Inquiry submitted successfully! We will contact you soon.',
            data: inquiry
        });

    } catch (error) {
        next(error);
    }
};

// @desc    Get all inquiries with filters
// @route   GET /api/admin/inquiries
// @access  Private
exports.getAllInquiries = async (req, res, next) => {
    try {
        const {
            page = 1,
            limit = 20,
            status,
            brand,
            course,
            source,
            search,
            startDate,
            endDate,
            sortBy = 'createdAt',
            order = 'desc'
        } = req.query;

        // Build filter
        const filter = {};
        if (status) filter.status = status;
        if (brand) filter.brand = brand;
        if (course) filter.course = course;
        if (source) filter.source = source;
        
        if (search) {
            filter.$or = [
                { name: { $regex: search, $options: 'i' } },
                { phone: { $regex: search, $options: 'i' } },
                { email: { $regex: search, $options: 'i' } }
            ];
        }

        if (startDate || endDate) {
            filter.createdAt = {};
            if (startDate) filter.createdAt.$gte = new Date(startDate);
            if (endDate) filter.createdAt.$lte = new Date(endDate);
        }

        // Execute query
        const inquiries = await Inquiry.find(filter)
            .populate('assignedTo', 'name email')
            .sort({ [sortBy]: order === 'desc' ? -1 : 1 })
            .limit(limit * 1)
            .skip((page - 1) * limit)
            .exec();

        const count = await Inquiry.countDocuments(filter);

        res.json({
            success: true,
            data: inquiries,
            totalPages: Math.ceil(count / limit),
            currentPage: parseInt(page),
            totalCount: count
        });

    } catch (error) {
        next(error);
    }
};

// @desc    Get inquiry by ID
// @route   GET /api/admin/inquiries/:id
// @access  Private
exports.getInquiryById = async (req, res, next) => {
    try {
        const inquiry = await Inquiry.findById(req.params.id)
            .populate('assignedTo', 'name email')
            .populate('notes.addedBy', 'name');

        if (!inquiry) {
            return res.status(404).json({
                success: false,
                message: 'Inquiry not found'
            });
        }

        res.json({
            success: true,
            data: inquiry
        });

    } catch (error) {
        next(error);
    }
};

// @desc    Update inquiry
// @route   PUT /api/admin/inquiries/:id
// @access  Private
exports.updateInquiry = async (req, res, next) => {
    try {
        const { status, assignedTo, followUpDate } = req.body;

        const inquiry = await Inquiry.findByIdAndUpdate(
            req.params.id,
            { status, assignedTo, followUpDate },
            { new: true, runValidators: true }
        );

        if (!inquiry) {
            return res.status(404).json({
                success: false,
                message: 'Inquiry not found'
            });
        }

        res.json({
            success: true,
            data: inquiry
        });

    } catch (error) {
        next(error);
    }
};

// @desc    Add note to inquiry
// @route   POST /api/admin/inquiries/:id/notes
// @access  Private
exports.addNote = async (req, res, next) => {
    try {
        const { text } = req.body;

        const inquiry = await Inquiry.findById(req.params.id);
        if (!inquiry) {
            return res.status(404).json({
                success: false,
                message: 'Inquiry not found'
            });
        }

        inquiry.notes.push({
            text,
            addedBy: req.user._id,
            addedAt: Date.now()
        });

        await inquiry.save();

        res.json({
            success: true,
            data: inquiry
        });

    } catch (error) {
        next(error);
    }
};

// @desc    Export inquiries to CSV
// @route   GET /api/admin/inquiries/export/csv
// @access  Private
exports.exportToCSV = async (req, res, next) => {
    try {
        const inquiries = await Inquiry.find({})
            .populate('assignedTo', 'name')
            .lean();

        const csvData = inquiries.map(inq => ({
            Name: inq.name,
            Phone: inq.phone,
            Email: inq.email || '',
            Course: inq.course,
            Brand: inq.brand,
            Status: inq.status,
            Source: inq.source,
            'Assigned To': inq.assignedTo?.name || 'Unassigned',
            'Created At': new Date(inq.createdAt).toLocaleString()
        }));

        const csv = Papa.unparse(csvData);

        res.setHeader('Content-Type', 'text/csv');
        res.setHeader('Content-Disposition', 'attachment; filename=inquiries.csv');
        res.send(csv);

    } catch (error) {
        next(error);
    }
};

// @desc    Delete inquiry
// @route   DELETE /api/admin/inquiries/:id
// @access  Private (Super Admin only)
exports.deleteInquiry = async (req, res, next) => {
    try {
        const inquiry = await Inquiry.findByIdAndDelete(req.params.id);

        if (!inquiry) {
            return res.status(404).json({
                success: false,
                message: 'Inquiry not found'
            });
        }

        res.json({
            success: true,
            message: 'Inquiry deleted successfully'
        });

    } catch (error) {
        next(error);
    }
};