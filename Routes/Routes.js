const router = require('express').Router();
const constant = require('../src/MailUtils/MailUtils.js')
// vrai envoi de mail
const { signup, getbill } = require('../src/Controller/vraiEnvoiMailController.js')

// simulation d'envoi de mail par mailhog
const {  sendMailAction } = require('../src/Controller/sendMailController/sendMailAction.js')
console.log(constant.MAIL_TEST.route);
/** HTTP Request */
router.post('/user/signup', signup);
router.post('/product/getbill', getbill);
//router.get('/health', health);
router.post(constant.MAIL_TEST.route, sendMailAction);
//router.post('/sendTest', sendMailController);


module.exports = router;