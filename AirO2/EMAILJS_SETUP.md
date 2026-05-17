# EmailJS Setup Guide

## Contact Form Integration

The contact form is already integrated with EmailJS using template ID: `template_otsxn6r`

## Setup Steps

1. **Get your EmailJS credentials:**
   - Go to https://www.emailjs.com/
   - Sign up or log in to your account
   - Create a new Email Service (Gmail, Outlook, etc.)
   - Note your **Service ID**
   - Go to Account > General and copy your **Public Key**

2. **Update the Contact page:**
   - Open: `src/app/pages/Contact.tsx`
   - Line 24: Replace `"YOUR_SERVICE_ID"` with your actual EmailJS Service ID
   - Line 32: Replace `"YOUR_PUBLIC_KEY"` with your actual EmailJS Public Key

3. **Template Configuration:**
   - The template ID `template_otsxn6r` is already configured
   - Make sure your EmailJS template includes these variables:
     - `{{from_name}}` - Sender's full name
     - `{{from_email}}` - Sender's email
     - `{{company}}` - Sender's company
     - `{{message}}` - The message content

## Contact Information

Your contact details are already configured:
- **Email:** manishdemoacc@gmail.com
- **Phone:** +91 86103 36533
- **WhatsApp:** Clicking the WhatsApp button opens chat at https://wa.me/918610336533

## Testing

After adding your credentials, test the contact form by:
1. Navigate to the Contact page
2. Fill out the form
3. Click "Send Message"
4. You should see a success toast notification
5. Check your email for the message

## Troubleshooting

If emails aren't sending:
- Verify your Service ID and Public Key are correct
- Check EmailJS dashboard for quota limits
- Ensure template ID matches your EmailJS template
- Check browser console for error messages
