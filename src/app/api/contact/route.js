import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY || 're_dummy_key_to_pass_build');

export async function POST(request) {
    try {
        const { name, email, message } = await request.json();

        if (!name || !email || !message) {
            return new Response(JSON.stringify({ error: 'Missing required fields' }), { status: 400 });
        }

        const data = await resend.emails.send({
            from: 'Portfolio Contact <onboarding@resend.dev>',
            to: ['nanditaak19@gmail.com', 'nanditaak.ad24@bitsathy.ac.in'],
            subject: `New Portfolio Message from ${name}`,
            html: `
                <h3>You have a new message from your portfolio website!</h3>
                <p><strong>Name: </strong> ${name}</p>
                <p><strong>Email: </strong> ${email}</p>
                <p><strong>Message: </strong></p>
                <p>${message}</p>
            `,
            reply_to: email,
        });

        return new Response(JSON.stringify({ success: true, data }), { status: 200 });
    } catch (error) {
        console.error('Error sending email:', error);
        return new Response(JSON.stringify({ error: 'Failed to send email' }), { status: 500 });
    }
}
