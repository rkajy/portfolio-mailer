const express = require("express");
const nodemailer = require("nodemailer");
const config = require("config");
const constant = require('../../MailUtils/MailUtils')
const { FROM, WORKSPACE_PATH } = require('../../../env.js')
const { convert } = require('html-to-text');
const ejs = require('ejs');

const app = express();

app.use(express.json({ extended: false }));

// config info
const transporter = nodemailer.createTransport({
    host: config.get("mailhog.host"),
    port: config.get("mailhog.smtp_port")
});

const htmlToTextPlain = (html) => {
    const options = {
        wordwrap: 130,
    };
    return convert(html, options);
}
const sendMailAction = (req, res) => {
    console.log('test', req.body);

    const { to, cc, bcc, mailId, subject, body } = req.body;

    const path = constant.MAIL_TEST.template;
    //console.log(path);

    ejs.renderFile(path, {to, subject}, (error, html) => {

        const mailOptions = {
            from: FROM,
            to: to,
            subject: subject,
            text: htmlToTextPlain(html),//body,
            html: html,
            attachments: [
                {
                    filename: 'sexy.png',
                    path: WORKSPACE_PATH + '/resources/email/images/sexy.png',
                },
                {
                    filename: 'chien.png',
                    path: WORKSPACE_PATH + '/resources/email/images/chien.png',
                }
            ]
        };

        if(error){
            console.log(error);
        }
        else {
            const obj = transporter.sendMail(mailOptions);

            if (!obj) {
                res.status(500).json({
                    status: "internal server error",
                    message: "error sending message"
                });
            }
        }
    }       );

    res.status(201).json({
        status: "create",
        message: "message sent"
    });
}

module.exports = {
    sendMailAction: sendMailAction
}