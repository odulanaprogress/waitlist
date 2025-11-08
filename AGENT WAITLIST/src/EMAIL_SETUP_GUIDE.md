# Email Confirmation Setup Guide for AGENT Waitlist

This guide will help you set up email confirmations for your AGENT waitlist signups.

## Overview

When users sign up for the waitlist, they should receive a confirmation email that:
- Confirms their registration
- Shows their queue position
- Explains what AGENT is
- Sets expectations for future updates

## Current Status

✅ **Duplicate prevention is already working** - Users cannot register twice with the same email
✅ **Social media icons added** - Footer with Instagram, LinkedIn, Facebook, X (Twitter), and YouTube
✅ **Success message updated** - Shows users they'll receive an email (ready for when you enable it)

⏳ **Email sending is ready to configure** - Follow the steps below to enable it

## Recommended Email Service: Resend

We recommend using [Resend](https://resend.com) for sending transactional emails. It's developer-friendly and has great deliverability.

### Step 1: Set up Resend Account

1. Go to [resend.com](https://resend.com) and create an account
2. Verify your domain (or use their testing domain for development)
3. Get your API key from the dashboard

### Step 2: Add API Key to Supabase

1. Go to your Supabase Dashboard
2. Navigate to **Edge Functions** → **Settings**
3. Add a new secret:
   - Name: `RESEND_API_KEY`
   - Value: Your Resend API key

### Step 3: Update the Edge Function

In `/supabase/functions/server/index.tsx`, replace the TODO section (around line 83) with:

```typescript
// Send confirmation email
const RESEND_API_KEY = Deno.env.get('RESEND_API_KEY');
if (RESEND_API_KEY) {
  try {
    const emailResponse = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        'Authorization': \`Bearer \${RESEND_API_KEY}\`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: 'AGENT <noreply@yourdomain.com>', // Replace with your verified domain
        to: [email],
        subject: "Welcome to AGENT - You're on the Waitlist! 🏠",
        html: \`
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; background-color: #0F1A2F; color: #ffffff; padding: 40px 20px;">
            <div style="text-align: center; margin-bottom: 30px;">
              <h1 style="color: #00F5FF; margin: 0; font-size: 32px;">Welcome to AGENT!</h1>
            </div>
            
            <div style="background-color: rgba(255, 255, 255, 0.05); border-radius: 12px; padding: 30px; border: 1px solid rgba(0, 245, 255, 0.2);">
              <p style="font-size: 18px; margin-bottom: 20px;">🎉 You're officially on the waitlist!</p>
              
              <div style="background-color: rgba(0, 245, 255, 0.1); padding: 20px; border-radius: 8px; margin: 20px 0; text-align: center;">
                <p style="margin: 0; font-size: 14px; color: #00F5FF;">Your Queue Position</p>
                <p style="margin: 10px 0 0 0; font-size: 36px; font-weight: bold; color: #00F5FF;">#\${queuePosition}</p>
              </div>
              
              <p style="margin-bottom: 15px;">Thank you for joining AGENT - the revolutionary location-focused rental platform that's changing how people find their perfect home.</p>
              
              <h3 style="color: #00F5FF; margin-top: 25px;">What is AGENT?</h3>
              <p>AGENT is transforming apartment hunting by allowing you to search precisely by <strong>State → Local Government Area → Community</strong>. Every property is professionally vetted with complete videos and 3D models, and we provide escrow protection for your peace of mind.</p>
              
              <h3 style="color: #00F5FF; margin-top: 25px;">What happens next?</h3>
              <ul style="line-height: 1.8; padding-left: 20px;">
                <li>You'll receive exclusive updates about our launch progress</li>
                <li>Get early access to vetted properties when we launch in 3 months</li>
                <li>Enjoy special launch pricing and benefits</li>
                <li>Priority customer support from our dedicated team</li>
              </ul>
              
              <p style="margin-top: 25px; padding-top: 25px; border-top: 1px solid rgba(255, 255, 255, 0.1); font-size: 14px; color: #cccccc;">
                We're excited to have you on board! Stay tuned for more updates as we approach our launch.
              </p>
            </div>
            
            <div style="text-align: center; margin-top: 30px; font-size: 12px; color: #999999;">
              <p>© \${new Date().getFullYear()} AGENT. Find your perfect home. Anywhere.</p>
              <p style="margin-top: 10px;">If you have any questions, feel free to reply to this email.</p>
            </div>
          </div>
        \`,
      }),
    });

    if (!emailResponse.ok) {
      const errorData = await emailResponse.json();
      console.log('Resend API error:', errorData);
    } else {
      console.log(\`Confirmation email sent to \${email}\`);
    }
  } catch (emailError) {
    console.log('Email send failed:', emailError);
  }
}
```

### Step 4: Deploy and Test

1. Deploy your updated edge function
2. Test with a signup using your email
3. Check your inbox for the confirmation email

## Alternative Email Services

### SendGrid

```typescript
const SENDGRID_API_KEY = Deno.env.get('SENDGRID_API_KEY');
await fetch('https://api.sendgrid.com/v3/mail/send', {
  method: 'POST',
  headers: {
    'Authorization': \`Bearer \${SENDGRID_API_KEY}\`,
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    personalizations: [{ to: [{ email }] }],
    from: { email: 'noreply@yourdomain.com', name: 'AGENT' },
    subject: "Welcome to AGENT - You're on the Waitlist! 🏠",
    content: [{ type: 'text/html', value: emailHtml }],
  }),
});
```

### Supabase Auth (if using Supabase Auth)

If you're using Supabase Authentication, you can use their built-in email templates:
1. Go to Authentication → Email Templates in Supabase Dashboard
2. Customize the templates with your branding
3. Use Supabase's email sending through their API

## Email Template Customization

The current email template includes:
- ✅ AGENT branding with #00F5FF cyan accent
- ✅ Queue position display
- ✅ Company overview
- ✅ What to expect next
- ✅ Professional design matching your glassmorphism theme

Feel free to customize the HTML template to match your exact branding needs.

## Social Media Links

Don't forget to update the social media links in `/components/AgentFooter.tsx`:

```typescript
href="https://instagram.com/YOUR_HANDLE"
href="https://linkedin.com/company/YOUR_COMPANY"
href="https://facebook.com/YOUR_PAGE"
href="https://x.com/YOUR_HANDLE"
href="https://youtube.com/@YOUR_CHANNEL"
```

## Testing Email Delivery

Before going live:
1. Test with multiple email providers (Gmail, Outlook, Yahoo)
2. Check spam folder placement
3. Verify all links work
4. Test on mobile and desktop email clients
5. Send test emails to your team

## Troubleshooting

**Emails going to spam?**
- Verify your domain with your email provider
- Set up SPF, DKIM, and DMARC records
- Use a professional "from" address (not gmail.com)

**Emails not sending?**
- Check Supabase Edge Function logs
- Verify API key is correctly set
- Ensure your email service account is active

**Need help?**
- Resend documentation: https://resend.com/docs
- SendGrid documentation: https://docs.sendgrid.com
- Supabase Edge Functions: https://supabase.com/docs/guides/functions

---

**Current Implementation Status:**
- ✅ Duplicate registration prevention (working)
- ✅ Social media footer icons (Instagram, LinkedIn, Facebook, X, YouTube)
- ✅ Success message prompts users to check email
- ⏳ Email sending (ready to enable with steps above)
