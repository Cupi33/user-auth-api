import rateLimit, {ipKeyGenerator} from "express-rate-limit";

//Auth route-Track by IP
export const routeAuth = rateLimit ({
    
    windowMs : 10 * 60 * 1000,  //10 minutes
    limit : 3,
    keyGenerator : (req) => {
        console.log('Rate limit key:', req.user?.id)
        ipKeyGenerator(req.ip)
    },
    message : {message : 'Too many request. Try again later.'},
    legacyHeaders : false,
    standardHeaders : true
})


//Protected Route-Track by userID
export const routeProtected = rateLimit({

    windowMs : 10 * 60 * 1000,  //10 minutes
    limit : 2,
    keyGenerator : (req) => {console.log('Rate limit key:', req.user?.id),
        req.user.id ?? ipKeyGenerator(req.ip)
    }, 
    message : {message : 'Too many request. Try again later.'},
    legacyHeaders : false,
    standardHeaders : true
})