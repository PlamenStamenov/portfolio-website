import { useState } from 'react';
import { contact } from '../content';
import { EMPTY_FORM, sendMessage, validate } from '../lib/contactForm';

const FIELDS = [
    { name: 'name', label: 'Name', autoComplete: 'name' },
    { name: 'email', label: 'Email', type: 'email', autoComplete: 'email' },
    { name: 'subject', label: 'Subject' },
    { name: 'message', label: 'Message', multiline: true },
];

export default function ContactForm() {
    const [form, setForm] = useState(EMPTY_FORM);
    const [errors, setErrors] = useState({});
    const [status, setStatus] = useState('idle'); // idle, sending, sent or failed

    const submit = async (event) => {
        event.preventDefault();
        if (status === 'sending') return;

        const found = validate(form);
        setErrors(found);
        const [firstInvalid] = Object.keys(found);
        if (firstInvalid) {
            event.currentTarget.elements[firstInvalid].focus();
            return;
        }

        setStatus('sending');
        try {
            await sendMessage(form);
            setForm(EMPTY_FORM);
            setStatus('sent');
        } catch {
            setStatus('failed');
        }
    };

    return (
        <form onSubmit={submit} noValidate>
            {FIELDS.map(({ name, label, multiline, ...props }) => {
                const Field = multiline ? 'textarea' : 'input';
                return (
                    <div key={name} className={`field field--${name}`}>
                        <label htmlFor={name}>{label}</label>
                        <Field
                            id={name}
                            name={name}
                            rows={multiline ? 5 : undefined}
                            value={form[name]}
                            onChange={(event) => setForm({ ...form, [name]: event.target.value })}
                            aria-invalid={Boolean(errors[name])}
                            aria-describedby={errors[name] ? `${name}-error` : undefined}
                            {...props}
                        />
                        {errors[name] && (
                            <p id={`${name}-error`} className="error">
                                {errors[name]}
                            </p>
                        )}
                    </div>
                );
            })}
            <button className="button" disabled={status === 'sending'}>
                {status === 'sending' ? 'Sending…' : 'Send message'}
            </button>
            <p role="status">
                {status === 'sent' && 'Thank you. Your message was sent.'}
                {status === 'failed' && `The message was not sent. Please email ${contact.email} instead.`}
            </p>
        </form>
    );
}
