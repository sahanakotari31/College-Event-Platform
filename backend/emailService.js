const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  }
});

const sendRegistrationEmail = async (studentEmail, studentName, eventName, eventDate) => {
  await transporter.sendMail({
    from: process.env.EMAIL_USER,
    to: studentEmail,
    subject: "CampusConnect - Event Registration Successful",
    html: `
      <h2>Hello ${studentName},</h2>
      <p>Your registration for <strong>${eventName}</strong> was successful!</p>
      <p><strong>Event Date:</strong> ${eventDate}</p>
      <p>Thank you for registering through CampusConnect.</p>
      <p>We look forward to seeing you!</p>
      <br/>
      <p>Regards,<br/>CampusConnect Team</p>
    `
  });
};

module.exports = sendRegistrationEmail;