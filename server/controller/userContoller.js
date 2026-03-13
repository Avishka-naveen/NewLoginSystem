import userModel from "../models/userModel.js";

export const getuserdata = async (req, res) => {
    try {
        // Get userId from the middleware (already verified)
        const userId = req.userId;  // Changed from req.body to req.userId

        const user = await userModel.findById(userId);  // No need for {userId}

        if (!user) {
            return res.status(404).json({ 
                success: false,
                message: 'User not found' 
            });
        }

        res.json({
            success: true,
            userData: {
                name: user.name,
                isAccounntVerified: user.isAccounntVerified
            }
        });
        
    } catch (error) {
        return res.json({
            success: false,
            message: error.message
        });
    }
}