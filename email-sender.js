const nodemailer = require('nodemailer');

let transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: 'ton.email@gmail.com',
    pass: 'MOT_DE_PASSE_APP_16_CHARS' // le mot de passe d'application
  }
});

let mailOptions = {
  from: 'ton.email@gmail.com',
  to: 'destinataire@gmail.com',
  subject: 'Test Node.js Email',
  text: 'Ceci est un email envoyé depuis Node.js!'
};

transporter.sendMail(mailOptions, (error, info) => {
  if (error) {
    return console.log('Erreur :', error);
  }
  console.log('Email envoyé :', info.response);
});
