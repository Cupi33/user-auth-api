import { json } from 'express'
import pool from './db/index.js'
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'

export const getTest = async (req , res) => {

    try{
        const [rows] = await pool.query('SELECT * FROM TEST')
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
        const [result] = await pool.query(
            'INSERT INTO user (username, password) VALUES (?,?)',
            [username, hashedPassword],
        )

        res.status(201).json({ 
            message: `User with username ${username} registered successfully`,
        });
    }
    catch(error){
        var message, errorCode

        const failMessage = "Failed to register user: "

        switch(error.errno)
        {
            case 1062:
                message = "Username already exists"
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
        const [userExists] = await pool.query(
            'SELECT * FROM user WHERE username = ?',
            [username]
        )

        if(userExists.length === 0)
        {
            return res.status(404).json({message: "User does not exist"})
        }
        
        //3rd validation : Check if password matches
        const user = userExists[0]
        const isPasswordMatch = await bcrypt.compare(password, user.password)

        if(!isPasswordMatch)
        {
            return res.status(401).json({message: "Invalid password"})
        }


        //If all validation pass , generate JWT access token
        const accessToken = jwt.sign(
            {
                id : user.id,
                username : user.username
            },
            process.env.JWT_SECRET,
            {
                expiresIn : process.env.JWT_EXPIRES_IN  || '1m'
            }
        )

        res.status(200).json({
            message : "User logged in successfully",
            accessToken : accessToken,
            user : {
                id : user.id,
                username : user.username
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

export default {
    getTest,
    justTest,
    registerUser,
    loginUser
}