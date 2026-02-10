import { Router } from 'express';
import { register, login, getMe, updateUserProfile } from '../services/auth.service';
import { protect } from '../middleware/auth.middleware';
import { getDb } from '../config/db.config';

const router = Router();

// @route   POST /api/auth/register
// @desc    Register a new user
// @access  Public
router.post('/auth/register', async (req, res) => {
  console.log('Registration request received:', { body: req.body });
  
  // Input validation
  const { name, email, password } = req.body;
  if (!name || !email || !password) {
    console.log('Missing required fields');
    return res.status(400).json({ 
      success: false, 
      message: 'Please provide name, email, and password' 
    });
  }

  try {
    console.log('Attempting to register user:', { email });
    const { user, token } = await register({ name, email, password });
    console.log('User registered successfully:', { userId: user._id, email: user.email });
    
    // user is already a plain object from the service (toObject already called there)
    res.status(201).json({ 
      success: true, 
      token, 
      user 
    });
  } catch (error: any) {
    console.error('Registration error:', error);
    const statusCode = error.message.includes('already exists') ? 409 : 400;
    res.status(statusCode).json({ 
      success: false, 
      message: error.message || 'Registration failed. Please try again.' 
    });
  }
});

// @route   POST /api/auth/login
// @desc    Login user
// @access  Public
router.post('/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const { user, token } = await login(email, password);
    console.log('\n======== LOGIN RESPONSE ========');
    console.log('User ID:', user._id);
    console.log('User Name:', user.name);
    console.log('User Email:', user.email);
    console.log('User Role:', user.role);
    console.log('Full user object:', JSON.stringify(user, null, 2));
    console.log('==============================\n');
    res.json({ success: true, token, user });
  } catch (error: any) {
    res.status(401).json({ success: false, message: error.message });
  }
});

// @route   GET /api/auth/me
// @desc    Get current user
// @access  Private
router.get('/auth/me', protect, async (req: any, res) => {
  try {
    const user = await getMe(req.user.id);
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }
    res.json({ success: true, user });
  } catch (error: any) {
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// @route   PUT /api/auth/profile
// @desc    Update user profile
// @access  Private
router.put('/auth/profile', protect, async (req: any, res) => {
  try {
    const { phone, addresses } = req.body;
    const user = await updateUserProfile(req.user.id, { phone, addresses });
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }
    res.json({ success: true, user });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message || 'Server error' });
  }
});

// @route   POST /api/auth/logout
// @desc    Logout user (clears token on frontend)
// @access  Public
router.post('/auth/logout', (req, res) => {
  res.json({ success: true, message: 'Logged out successfully' });
});

// @route   POST /api/auth/addresses
// @desc    Add a new address to the authenticated user's profile
// @access  Private
router.post('/auth/addresses', protect, async (req: any, res) => {
  try {
    const newAddr = req.body;
    if (!newAddr || !newAddr.address) {
      return res.status(400).json({ success: false, message: 'Invalid address' });
    }

    // Fetch current user
    const me = await getMe(req.user.id);
    const addresses = me?.addresses ? JSON.parse(me.addresses) : [];
    addresses.push(newAddr);

    const updated = await updateUserProfile(req.user.id, { addresses, phone: newAddr.phone });
    res.status(201).json({ success: true, user: updated });
  } catch (error: any) {
    console.error('Add address error:', error);
    res.status(500).json({ success: false, message: error.message || 'Failed to add address' });
  }
});

// @route   PUT /api/auth/addresses/:index
// @desc    Update an existing address at index for the authenticated user
// @access  Private
router.put('/auth/addresses/:index', protect, async (req: any, res) => {
  try {
    const idx = parseInt(req.params.index, 10);
    const updatedAddr = req.body;

    const me = await getMe(req.user.id);
    const addresses = me?.addresses ? JSON.parse(me.addresses) : [];
    if (isNaN(idx) || idx < 0 || idx >= addresses.length) {
      return res.status(400).json({ success: false, message: 'Invalid address index' });
    }

    addresses[idx] = updatedAddr;
    const updated = await updateUserProfile(req.user.id, { addresses, phone: updatedAddr.phone });
    res.json({ success: true, user: updated });
  } catch (error: any) {
    console.error('Update address error:', error);
    res.status(500).json({ success: false, message: error.message || 'Failed to update address' });
  }
});

// Debug endpoint to check database users
router.get('/auth/debug/users', (req, res) => {
  const db = getDb();
  try {
    const users = db.prepare('SELECT id, name, email FROM users').all();
    res.json({ success: true, users: users, count: users.length });
  } catch (error: any) {
    res.json({ success: false, error: error.message });
  }
});

export default router;
