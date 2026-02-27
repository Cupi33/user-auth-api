import rateLimit from "express-rate-limit";

//Auth route-Track by IP
export const routeAuth = rateLimit ({
    
    windowMs : 10 * 60 * 1000,  //10 minutes
    limit : 3,
    keyGenerator : (req) => req.ip,
    message : {message : 'Too many request. Try again later.'},
    legacyHeaders : false,
    standardHeaders : true
})


//Protected Route-Track by userID
export const routeProtected = rateLimit({

    windowMs : 10 * 60 * 1000,  //10 minutes
    limit : 2,
    keyGenerator : (req) => req.user.id,
    message : {message : 'Too many request. Try again later.'},
    legacyHeaders : false,
    standardHeaders : true
})