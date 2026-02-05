const jwt = require('jsonwebtoken');

module.exports = function (req, res, next) {
    // 1. Header se token nikalo
    const token = req.header('Authorization')?.replace('Bearer ', '');

    // 2. Agar token nahi hai
    if (!token) {
        console.error("❌ Auth Failed: Frontend ne Token nahi bheja!"); 
        return res.status(401).json({ msg: 'No token, authorization denied' });
    }

    // 3. Token check karo
    try {
        // DHYAN DEIN: Yahan wahi Secret Key honi chahiye jo auth.js mein thi ('SECRET_KEY')
        const decoded = jwt.verify(token, 'SECRET_KEY'); 
        req.user = decoded;
        
        console.log("✅ Auth Success! User ID:", req.user.user_id); // Success message
        next(); // Aage jane do
    } catch (err) {
        console.error("❌ Auth Failed: Token Galat/Expired hai!");
        res.status(401).json({ msg: 'Token is not valid' });
    }
};