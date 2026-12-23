export const EMPTY_FORM = { name: '', email: '', subject: '', message: '' };

const LABELS = { name: 'your name', email: 'your email address', subject: 'a subject', message: 'a message' };

export function validate(form) {
    const errors = {};
    for (const [field, label] of Object.entries(LABELS)) {
        if (!form[field].trim()) errors[field] = `Enter ${label}.`;
    }
    if (!errors.email && !/^\S+@\S+\.\S+$/.test(form.email.trim())) {
        errors.email = 'Enter a full email address, such as name@example.com.';
    }
    return errors;
}

// EmailJS ids are meant to be public. The library loads only when someone sends a message.
export async function sendMessage(form) {
    const { default: emailjs } = await import('@emailjs/browser');
    await emailjs.send(
        'service_7p9xnuh',
        'template_9mdqp2b',
        { from_name: form.name, from_email: form.email, subject: form.subject, message: form.message },
        { publicKey: '83wlyhITjwRLXHZZV' }
    );
}
