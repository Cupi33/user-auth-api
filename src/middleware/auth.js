import jwt from 'jsonwebtoken'

export const verifyAccessToken = (req, res, next) => {

    try{

        //Get the token from header
        const authHeader = req.headers['authorization']
        const token = authHeader && authHeader.split(' ')[1]

        //Check if token is exists
        if(!token)
        {
            return res.status(401).json({ message: 'Access token is missing' })
        }

        //Verify the token
        const decoded = jwt.verify(token, process.env.JWT_ACCESS_SECRET)

        //Attach the user information to the request object
        req.user = decoded

        next()
    }
    catch(error)
    {
        console.error('Error verifying access token:', error)
        return res.status(403).json({ message: 'Invalid or expired access token' })
    }
}