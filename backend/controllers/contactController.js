const Contact = require('../models/Contact');

// @desc    Get all contacts or search by name
// @route   GET /api/contacts?search=
// @access  Public
const getContacts = async (req, res) => {
  try {
    const { search } = req.query;
    let query = {};

    // If search parameter exists, use MongoDB $regex for case-insensitive search
    if (search) {
      query.name = { $regex: search, $options: 'i' };
    }

    // Find contacts based on query and sort by most recent first
    const contacts = await Contact.find(query).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: contacts.length,
      data: contacts
    });
  } catch (error) {
    console.error('Error fetching contacts:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while fetching contacts'
    });
  }
};

// @desc    Create a new contact
// @route   POST /api/contacts
// @access  Public
const createContact = async (req, res) => {
  try {
    const { name, phone, email, tag } = req.body;

    // Validate required fields
    if (!name || !phone) {
      return res.status(400).json({
        success: false,
        message: 'Name and phone are required fields'
      });
    }

    // Create new contact in MongoDB
    const contact = await Contact.create({
      name,
      phone,
      email,
      tag
    });

    res.status(201).json({
      success: true,
      message: 'Contact created successfully',
      data: contact
    });
  } catch (error) {
    console.error('Error creating contact:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while creating contact'
    });
  }
};

// @desc    Update a contact
// @route   PUT /api/contacts/:id
// @access  Public
const updateContact = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, phone, email, tag } = req.body;

    // Check if contact exists
    let contact = await Contact.findById(id);
    if (!contact) {
      return res.status(404).json({
        success: false,
        message: 'Contact not found'
      });
    }

    // Update contact in MongoDB
    contact = await Contact.findByIdAndUpdate(
      id,
      { name, phone, email, tag },
      { new: true, runValidators: true }
    );

    res.status(200).json({
      success: true,
      message: 'Contact updated successfully',
      data: contact
    });
  } catch (error) {
    console.error('Error updating contact:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while updating contact'
    });
  }
};

// @desc    Delete a contact
// @route   DELETE /api/contacts/:id
// @access  Public
const deleteContact = async (req, res) => {
  try {
    const { id } = req.params;

    // Check if contact exists
    const contact = await Contact.findById(id);
    if (!contact) {
      return res.status(404).json({
        success: false,
        message: 'Contact not found'
      });
    }

    // Delete contact from MongoDB
    await Contact.findByIdAndDelete(id);

    res.status(200).json({
      success: true,
      message: 'Contact deleted successfully',
      data: {}
    });
  } catch (error) {
    console.error('Error deleting contact:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while deleting contact'
    });
  }
};

module.exports = {
  getContacts,
  createContact,
  updateContact,
  deleteContact
};
