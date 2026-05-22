const nodemailer = require('nodemailer');
const config = require('../../config/index');

const hasSmtpCredentials = Boolean(config.email.user && config.email.pass);

let transporter;

if (process.env.NODE_ENV !== 'test' && hasSmtpCredentials) {
  transporter = nodemailer.createTransport({
    host: config.email.host,
    port: config.email.port,
    auth: {
      user: config.email.user,
      pass: config.email.pass,
    },
  });
}

exports.isDevEmailMode = () =>
  process.env.NODE_ENV !== 'test' && process.env.NODE_ENV !== 'production' && !hasSmtpCredentials;

exports.logDevOtp = (email, code, purpose = 'email verification') => {
  const banner = '══════════════════════════════════════════════════';
  const lines = [
    '',
    banner,
    `  UniRoom — ${purpose} (SMTP not configured)`,
    `  Email: ${email}`,
    `  Code:  ${code}`,
    banner,
    '',
  ];
  const message = lines.join('\n');
  process.stderr.write(`${message}\n`);
  // eslint-disable-next-line no-console
  console.warn(message);
};

exports.sendEmail = async ({ to, subject, text, html }) => {
  if (process.env.NODE_ENV === 'test') {
    return { messageId: 'test' };
  }

  if (!transporter) {
    return { messageId: 'dev-console' };
  }

  return transporter.sendMail({
    from: config.email.from,
    to,
    subject,
    text,
    html,
  });
};
