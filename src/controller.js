import { json } from 'express'
import pool from './db/index.js'
import db from './models/index.js'
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'
import { generateAccessToken, generateRefreshToken, saveRefreshToken, deleteRefreshToken, verifyRefreshToken } from './utils/tokenUtils.js'

const {test, user} = db


export const getTest = async (req , res) => {

    try{
        const rows = await test.findAll()
        res.status(200).json({
            message : "Data fetched successfully",
            data : rows
        })
    }
    catch(error){
        console.error('Encounter error while fetching data:', error);
        res.status(500).json({
            message : "Internal Server Error"
        })
    }
}

export const justTest = (req, res) => {  // Add req, res parameters
    console.log("This is just a test function");
    res.status(200).json({  // Send a response
        message: "Just test route working!"
    })
}

export const registerUser = async (req,res) => {

    try{
        const {username, password} = req.body
        const hashedPassword = await bcrypt.hash(password, 10)

        //Insert into database credentials
        const result = await user.create({
            username : username,
            password : hashedPassword
        })

        res.status(201).json({ 
            message: `User with username ${username} registered successfully`,
        });
    }
    catch(error){
        var message, errorCode
        const failMessage = 'Unable to register user.'

        //For database error
        if(error.original)
        {
             switch(error.original.errno)
                {
                    case 1062:
                        message = "Username already exists in db"
                        errorCode = 409
                        break
                                
                    case 1406:
                        message = "Username is too long"
                        errorCode = 400
                        break

                    case 1048:
                        message = "Username and password are required"
                        errorCode = 400
                        break

                    default:
                        message = "Internal Server Error"
                        errorCode = 500
                        break
                }
        }
        
        else if(error.errors)
        {
            const errorMessages = error.errors.map(err => {

                let columnName = err.path 
                
                switch(err.validatorKey)
                {
                    case 'len' :
                        return `${columnName} length must be ${err.validatorArgs[0]} - ${err.validatorArgs[1]}`

                    case 'is_null' :
                    case 'notNull Violation' :
                        return `${columnName} cannot be empty`
                    
                    default :
                        return 'Validation issue'
                }
            })

            message = errorMessages.join(',')
            errorCode = 400
            
        }
        else{
            message = 'Internal Server Error',
            errorCode = 500
        }

        return res.status(errorCode).json({message: failMessage + message})
    }
}

export const loginUser = async (req, res) => {
    
    try{

        const {username, password} = req.body

        //1st validation : Username and password should be present 
        if(!username || !password)
        {
            return res.status(400).json({message: "Username and password are required"})
        }

        //2nd validation : Check if user exists
        const userExists = await user.findOne({
            where : {
                username : username
            }
        })

        if(userExists.length === 0)
        {
            return res.status(404).json({message: "User does not exist"})
        }
        
        //3rd validation : Check if password matches
        const isPasswordMatch = await bcrypt.compare(password, userExists.password)

        if(!isPasswordMatch)
        {
            return res.status(401).json({message: "Invalid password"})
        }


        //If all validation pass , create access token and refresh token
        const accessToken = generateAccessToken(user)
        const refreshToken = generateRefreshToken(user)

        //Save refresh token in databse
        await saveRefreshToken(userExists.id, refreshToken)
            

        res.status(200).json({
            message : "User logged in successfully",
            accessToken : accessToken,
            refreshToken : refreshToken,
            user : {
                id : user.id,
                username : user.username,
                role : user.role
            }
        })


    }
    catch(error){
        console.error('Error during user login:', error);
        res.status(500).json({
            message : "Internal Server Error"
        })
    }
}

export const refreshAccessToken = async (req, res) => {

    try{
        const {refreshToken} = req.body

        //Validation refresh token is present
        if(!refreshToken)
        {
            return res.status(401).json({message: "Refresh token is required"})
        }

        //Check if refresh token is exists in database
        if(!await verifyRefreshToken(refreshToken))
        {
            return res.status(401).json({message: "Invalid refresh token"})
        }

        //Verify refresh token
        const decoded = jwt.verify(refreshToken, process.env.JWT_REFRESH_SECRET)

        //Generate new access token
        const accessToken = generateAccessToken(decoded)

        //Success new access token generated
        res.status(200).json({
            message : "Access token refreshed successfully",
            accessToken : accessToken
        })
        
    }
    catch(error){

        console.error('Error during access token refresh:', error)

        switch(error.name)
        {
            case 'TokenExpiredError' :
                return res.status(401).json({message: "Refresh token has expired"})
            
            case 'JsonWebTokenError' :
                return res.status(403).json({message: "Invalid refresh token"})
            
            case 'NotBeforeError' :
                return res.status(401).json({message: "Refresh token not active"})
            
            default :
                return res.status(500).json({message: `Internal Server Error: ${error.message}`})
        }
    }
}

export const logoutUser = async (req, res) => {

    try{

        const {refreshToken} = req.body

        //Validation if refresh token is present
        if(!refreshToken)
        {
            return res.status(400).json({message: "Refresh token is required"})
        }

        await deleteRefreshToken(refreshToken)

        //Success response
        res.status(200).json({
            message : "User logged out successfully"
        })

    }
    catch(error)
    {
        console.error('Error during user logout:', error)
        res.status(500).json({
            message : "Internal Server Error"
        })
    }
}

export const adminTest = async (req, res) => {

    try{

        const [results] = await pool.query('SELECT username, role, created_at FROM user')
        res.status(200).json({
            message : "Admin access granted. Here is the list of all users.",
            data : results
        })
    }
    catch(error)
    {
        console.error('Error in admin test:', error)
        res.status(500).json({
            message : "Internal Server Error"
        })
    }
}

export default {
    getTest,
    justTest,
    registerUser,
    loginUser,
    refreshAccessToken,
    logoutUser, 
    adminTest
}