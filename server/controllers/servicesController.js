// controllers/servicesController.js
const serviceModel = require('../models/serviceModel');

// CREATE
// controllers/servicesController.j

async function createService(req, res) {
  try {
    const { title, description = null, category = null, price, time_req } = req.body;

    // provider_id MUST be from the authenticated user attached by middleware
    const provider_id = req.user.id;
    console.log("Creating service for provider_id:", req.user.id);
    console.log("Service data:", req.body);

    // Validate required fields
    if (!provider_id || !title || !price || !time_req) {
      return res.status(400).json({ message: 'provider_id, title, price, and time_req are required' });
    }

    const result = await serviceModel.createService({ provider_id, title, description, category, price, time_req });

    return res.status(201).json({ message: 'Service created', serviceId: result.insertId });
  } catch (error) {
    console.error('Error creating service:', error);
    return res.status(500).json({ message: 'Internal server error' });
  }
}





// READ ALL
async function getAllServices(req, res) {
  try {
    const rows = await serviceModel.getAllServices();
    res.json(rows);
  } catch (err) {
    console.error("Error fetching services:", err);
    res.status(500).json({ error: "Failed to fetch services" });
  }
}

// READ BY ID (Corrected Logic)
async function getServiceById(req, res) {
  try {
    // FIX: Get 'id' from req.params, not 'name'
    const { id } = req.params;
    const service = await serviceModel.findById(id); // Assumes you have a findById model function
    if (!service) return res.status(404).json({ error: "Service not found" });
    res.json(service);
  } catch (err) {
    console.error("Error fetching service:", err);
    res.status(500).json({ error: "Failed to fetch service" });
  }
}


// UPDATE by ID
async function updateService(req, res) {
  try {
    // FIX: Get 'id' from req.params
    const { id } = req.params;
    // FIX: Expect 'title' in the body for updates
    const { title, price, time_req } = req.body;

    if (!id) return res.status(400).json({ error: 'ID param is required' });
    if (!title || price == null || !time_req)
      return res.status(400).json({ error: 'title, price and time_req are required' });

    // FIX: Pass 'id' and the updated data to the model
    const result = await serviceModel.updService(id, title, price, time_req);

    if (result.affectedRows === 0) {
        return res.status(404).json({ error: "Service not found" });
    }
    return res.json({ message: 'Service updated' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to update service' });
  }
}

// DELETE by ID
async function deleteService(req, res) {
  try {
    // FIX: Get 'id' from req.params
    const { id } = req.params;
    const result = await serviceModel.delService(id);
    if (result.affectedRows === 0) return res.status(404).json({ error: "Service not found" });
    res.json({ message: "Service deleted" });
  } catch (err) {
    console.error("Error deleting service:", err);
    res.status(500).json({ error: "Failed to delete service" });
  }
}

// Note: Ensure your serviceModel functions (updService, delService) use the 'id' in the WHERE clause of their SQL queries.
module.exports = { createService, getAllServices, getServiceById, updateService, deleteService };