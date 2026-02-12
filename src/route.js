import express from 'express'
import controller from './controller.js'

const router = express.Router()

router.get('/test', controller.getTest)
router.get('/just-test', controller.justTest)
router.post('/register', controller.registerUser)
router.post('/login', controller.loginUser)

export default router