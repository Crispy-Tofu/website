import nodemailer from 'nodemailer';

async function sendEmail(data) {
	const naam = data.get('naam');
	const email = data.get('email');
	const apparaat = data.get('apparaat');
	const defect = data.get('probleem');

	let transporter = nodemailer.createTransport({
		host: process.env.SMTP_HOST || 'mail.mijndomein.nl',
		port: Number(process.env.SMTP_PORT) || 465,
		secure: true,
		auth: {
			user: process.env.SMTP_USER,
			pass: process.env.SMTP_PASS
		},
		tls: {
			rejectUnauthorized: false
		}
	});

	transporter.verify(function (error, success) {
		if (error) {
			console.log(error);
			return error;
		} else {
			console.log('Server is ready to take our messages');
		}
	});

	let message = {
		from: 'info@solelectronics.nl',
		to: 'info@solelectronics.nl',
		subject: 'Een nieuwe reparatie',
		html: `<h1>Contact Form</h1><br>
      <b>Name</b>: ${naam} <br> 
      <b>Email</b>: ${email}<br>
      <b>Apparaat</b>: ${apparaat}<br>
      <b>Message</b>: ${defect}`
	};

	let info = await transporter.sendMail(message);
	return info;
}

export { sendEmail };
