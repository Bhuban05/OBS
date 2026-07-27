const { User, Order } = require('../models/associations');

const updateUserProfile = async (req, res) => {
  try {
    const user = await User.findByPk(req.user.id);
    
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    
    const updateData = {
      name: req.body.name || user.name,
      email: req.body.email || user.email,
      address_street: req.body.address?.street,
      address_city: req.body.address?.city,
      address_state: req.body.address?.state,
      address_zip: req.body.address?.zipCode,
      address_country: req.body.address?.country
    };
    
    if (req.body.password) {
      updateData.password = req.body.password;
    }
    
    await user.update(updateData);
    
    res.json({
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
      address: {
        street: user.address_street,
        city: user.address_city,
        state: user.address_state,
        zipCode: user.address_zip,
        country: user.address_country
      }
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getUsers = async (req, res) => {
  try {
    const users = await User.findAll({
      attributes: { exclude: ['password'] }
    });
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getUserById = async (req, res) => {
  try {
    const user = await User.findByPk(req.params.id, {
      attributes: { exclude: ['password'] }
    });
    
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    
    res.json(user);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const updateUser = async (req, res) => {
  try {
    const user = await User.findByPk(req.params.id);
    
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    
    await user.update({
      name: req.body.name || user.name,
      email: req.body.email || user.email,
      role: req.body.role || user.role
    });
    
    res.json({
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const deleteUser = async (req, res) => {
  try {
    const user = await User.findByPk(req.params.id);
    
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    
    await user.destroy();
    res.json({ message: 'User removed' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  updateUserProfile,
  getUsers,
  getUserById,
  updateUser,
  deleteUser
};