

export const requireAdminRole = (req, res, next) => {

    try{

        //Check if the user exists
        if(!req.user)
            return res.status(401).json({message: "Unauthorized. User information is missing."})

        //Check if the user has admin role
        if(req.user.role !== 'admin')
            return res.status(403).json({message: "Access denied. Admins only."})

        next()
    }
    catch(error)
    {
        console.error('Error checking admin role:', error)
        res.status(500).json({message: "Internal Server Error"})
    }
}