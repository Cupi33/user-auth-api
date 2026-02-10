import pool from './db/index.js'
import bcrypt from 'bcrypt'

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

export default {
    getTest,
    justTest,
    registerUser
}