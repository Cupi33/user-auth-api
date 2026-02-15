import jwt from 'jsonwebtoken'
import pool from '../db/index.js'

// Function generates a JWT token for a user
export const generateAccessToken = (user) => {

    return jwt.sign(
        {
            id : user.id,
            username : user.username,
            role : user.role
        },
        process.env.JWT_ACCESS_SECRET,
        { 
            expiresIn : process.env.JWT_ACCESS_EXPIRES_IN
        }
    )

}


//Generates a refresh token for a user
export const generateRefreshToken = (user) => {

    return jwt.sign(
        {
            id : user.id,
            username : user.username,
            role : user.role
        },
        process.env.JWT_REFRESH_SECRET,
        {
            expiresIn : process.env.JWT_REFRESH_EXPIRES_IN
        }
    )
}


//Stores the refresh token in the database
export const saveRefreshToken = async (userId, refreshToken) =>
{
    const expiredAt = new Date( Date.now() + 604800000 ) // 7 day from now

    try{
        await pool.query(
        'INSERT INTO refreshToken (user_id, token, expiry_date) VALUES (?, ?, ?)',
        [userId, refreshToken, expiredAt]
    )
    }
    catch(error)
    {
        console.error('Error saving refresh token:', error)
        throw error
    }
}


//Deletes the refresh token from the database
export const deleteRefreshToken = async (refreshToken) => {

    try{

        await pool.query(
        'DELETE FROM refreshToken WHERE token = ?',
        [refreshToken]
    )
    }
    catch(error)
    {
        console.error('Error deleting refresh token:', error)
        throw error
    }
}


//Verifies and search the refresh token in the database
export const verifyRefreshToken = async (refreshToken) => {

    try{
        const [rows] = await pool.query(
        'SELECT * FROM refreshToken WHERE token = ? AND expiry_date > CURRENT_TIMESTAMP',
        [refreshToken]
        )

        if (rows.length === 0)
        {
            return false
        }
        else
        {
            return true
        }
    }
    catch(error)
    {
        console.error('Error verifying refresh token:', error)
        throw error
    }
}

export default {
    generateAccessToken,
    generateRefreshToken,
    saveRefreshToken,
    deleteRefreshToken,
    verifyRefreshToken
}