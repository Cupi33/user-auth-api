import express from 'express'
import { verifyAccessToken } from './middleware/auth.js'
import { requireAdminRole }  from './middleware/roleCheck.js'
import { routeAuth, routeProtected } from './middleware/rateLimiter.js'
import controller from './controller.js'

const router = express.Router()

router.get('/test', verifyAccessToken, routeProtected, controller.getTest)
router.get('/just-test', verifyAccessToken, routeProtected, controller.justTest)
router.post('/register', routeAuth, controller.registerUser)
router.post('/login',routeAuth, controller.loginUser)
router.post('/logout', controller.logoutUser)
router.post('/refresh-token', controller.refreshAccessToken)
router.get('/admin-test',verifyAccessToken, routeProtected, requireAdminRole, controller.adminTest)
router.get('/profile', verifyAccessToken, routeProtected, controller.viewPersonal)
router.post('/register-profile', verifyAccessToken, controller.registerProfile)

export default router