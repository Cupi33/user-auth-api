import pool from './db/index.js'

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

export default {
    getTest,
    justTest
}