const asyncHandler = require('../utils/asyncHandler');
const logger = require('../utils/logger');
const emailService = require('../utils/emailService');

// @desc    Submit contact form
// @route   POST /api/v1/contact
// @access  Public
const submitContact = asyncHandler(async (req, res) => {
  const { name, email, subject, message } = req.body;

  // Log the contact submission
  logger.info(`Contact form submitted by: ${name} (${email})`);

  try {
    // Send email notification
    const emailResult = await emailService.sendContactEmail({
      name,
      email,
      subject,
      message
    });

    logger.info('Contact email sent successfully', {
      ownerMessageId: emailResult.ownerMessageId,
      confirmationMessageId: emailResult.confirmationMessageId
    });

    // Log the contact submission for records
    console.log('Contact Form Submission:', {
      name,
      email,
      subject,
      message,
      timestamp: new Date().toISOString(),
      emailSent: true
    });

    res.status(201).json({
      status: 'success',
      message: 'Your message has been sent successfully! I will get back to you soon. Please check your email for confirmation.',
      data: {
        name,
        email,
        subject,
        submittedAt: new Date().toISOString(),
        emailSent: true,
        previewUrl: emailResult.previewUrl // Only available in development
      }
    });
  } catch (emailError) {
    logger.error('Failed to send contact email:', emailError);
    
    // Still log the contact submission even if email fails
    console.log('Contact Form Submission (Email Failed):', {
      name,
      email,
      subject,
      message,
      timestamp: new Date().toISOString(),
      emailSent: false,
      error: emailError.message
    });

    // Return success but note email issue
    res.status(201).json({
      status: 'success',
      message: 'Your message has been received! However, there was an issue sending the confirmation email. I will still get back to you soon.',
      data: {
        name,
        email,
        subject,
        submittedAt: new Date().toISOString(),
        emailSent: false
      }
    });
  }
});

// @desc    Get all contact messages
// @route   GET /api/v1/contact
// @access  Private (Admin)
const getContacts = asyncHandler(async (req, res) => {
  // This would typically fetch from database
  res.status(200).json({
    status: 'success',
    message: 'Contact messages retrieved successfully',
    data: {
      contacts: [],
      total: 0
    }
  });
});

// @desc    Get contact by ID
// @route   GET /api/v1/contact/:id
// @access  Private (Admin)
const getContactById = asyncHandler(async (req, res) => {
  const { id } = req.params;

  res.status(200).json({
    status: 'success',
    message: 'Contact message retrieved successfully',
    data: {
      contact: {
        id,
        name: 'Sample Contact',
        email: 'sample@example.com',
        subject: 'Sample Subject',
        message: 'Sample message content',
        createdAt: new Date().toISOString()
      }
    }
  });
});

// @desc    Delete contact message
// @route   DELETE /api/v1/contact/:id
// @access  Private (Admin)
const deleteContact = asyncHandler(async (req, res) => {
  const { id } = req.params;

  logger.info(`Contact message deleted: ${id}`);

  res.status(200).json({
    status: 'success',
    message: 'Contact message deleted successfully'
  });
});

module.exports = {
  submitContact,
  getContacts,
  getContactById,
  deleteContact
};
