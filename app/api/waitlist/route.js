import sgMail from '@sendgrid/mail';
import { PostHog } from 'posthog-node';

export async function POST(request) {

  // Initialize SendGrid with API key from environment
  sgMail.setApiKey(process.env.SENDGRID_API_KEY);

  // Initialize PostHog for server-side tracking
  const posthog = new PostHog(
    process.env.NEXT_PUBLIC_POSTHOG_KEY,
    {
      host: process.env.NEXT_PUBLIC_POSTHOG_HOST,
      flushAt: 1, // Flush events immediately in serverless environment
      flushInterval: 0, // Disable interval flushing
    }
  );

  try {
    // Parse the request body
    const { email, purpose } = await request.json();

      // Track API request
      posthog.capture({
        distinctId: email || 'anonymous',
        event: 'waitlist_api_request',
        properties: {
          has_email: !!email,
          has_purpose: !!purpose,
        }
      });

      // Validate input
      if (!email || !purpose) {
        posthog.capture({
          distinctId: email || 'anonymous',
          event: 'waitlist_api_validation_error',
          properties: {
            error: 'missing_fields',
            missing: !email && !purpose ? 'both' : !email ? 'email' : 'purpose'
          }
        });

        return Response.json(
          { error: 'Email and purpose are required' },
          { status: 400 }
        );
      }

      // Validate email format
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        return Response.json(
          { error: 'Invalid email format' },
          { status: 400 }
        );
      }

      // Format purpose for display
      const purposeLabels = {
        'user-interviews': 'User Interviews',
        'experience-testing': 'Experience Testing',
        'messaging-experimentation': 'Messaging Experimentation'
      };
      const purposeLabel = purposeLabels[purpose] || purpose;

      // Get current date and time
      const signupDate = new Date().toLocaleString('en-US', {
        dateStyle: 'full',
        timeStyle: 'short',
        timeZone: 'America/New_York'
      });

      // Email to the user who signed up
      const userEmailContent = {
        to: email,
        from: {
          email: process.env.FROM_EMAIL,
          name: process.env.FROM_NAME || 'Articos'
        },
        subject: "You're on the Articos waitlist",
        html: `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Arial, sans-serif; font-size: 14px; line-height: 1.5; color: #000000; }
    p { color: #000000; margin: 0 0 1em 0; }
    a { color: #0066cc; text-decoration: underline; }
    strong { color: #000000; }
  </style>
</head>
<body>
<p>Hi there,</p>

<p>Thanks for joining us - your exclusive spot on the Articos waitlist is confirmed!</p>

<p>Only 500 teams will get the chance to join early, and we're rolling out access in batches every week. That means your invite could be right around the corner.</p>

<p>Articos is the AI-first user testing and research platform that delivers human-like insights in just 30 minutes - powered by virtual users. No recruitment, no delays.</p>

<p>If you'd like to connect before your invite or learn more about how Articos fits your workflow, feel free to:</p>

<p><a href="https://calendly.com/shaheer-disrupt/articos">Book a quick call with Shaheer</a></p>

<p><a href="https://articosworkspace.slack.com/join/shared_invite/zt-3e26w5z5w-J5_lfX7AWCMI_oE2b~t6EQ">Join our Slack community</a> to connect with other early teams and get sneak peeks before launch.</p>

<p>Keep an eye on your inbox - your invite is coming soon.</p>

<p>Cheers,</p>

<p><strong>Shaheer Gadit</strong><br>
CEO & Founder, Articos<br>
<a href="https://www.linkedin.com/in/shaheer-gadit/">LinkedIn</a></p>
</body>
</html>
        `,
        text: `Hi there,

Thanks for joining us - your exclusive spot on the Articos waitlist is confirmed!

Only 500 teams will get the chance to join early, and we're rolling out access in batches every week. That means your invite could be right around the corner.

Articos is the AI-first user testing and research platform that delivers human-like insights in just 30 minutes - powered by virtual users. No recruitment, no delays.

If you'd like to connect before your invite or learn more about how Articos fits your workflow, feel free to:

Book a quick call with Shaheer: https://calendly.com/shaheer-disrupt/articos

Join our Slack community: https://articosworkspace.slack.com/join/shared_invite/zt-3e26w5z5w-J5_lfX7AWCMI_oE2b~t6EQ to connect with other early teams and get sneak peeks before launch.

Keep an eye on your inbox - your invite is coming soon.

Cheers,

Shaheer Gadit
CEO & Founder, Articos
https://www.linkedin.com/in/shaheer-gadit/
        `
      };

      // Email to admin (notification about new signup)
      const adminEmailContent = {
        to: process.env.ADMIN_EMAIL,
        from: {
          email: process.env.FROM_EMAIL,
          name: process.env.FROM_NAME || 'Articos'
        },
        subject: `New Articos Waitlist Signup: ${email}`,
        html: `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
</head>
<body style="margin: 0; padding: 20px; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Arial, sans-serif; background-color: #f5f5f5;">
  <div style="max-width: 600px; margin: 0 auto; background-color: #ffffff; border-radius: 8px; padding: 30px; box-shadow: 0 2px 4px rgba(0,0,0,0.1);">
    <h2 style="color: #333; margin-bottom: 20px;">New Waitlist Signup! 🎉</h2>

    <div style="background-color: #f8f9fa; padding: 20px; border-radius: 6px; margin-bottom: 20px;">
      <p style="margin: 0 0 10px 0; color: #555;"><strong>Email:</strong> ${email}</p>
      <p style="margin: 0 0 10px 0; color: #555;"><strong>Purpose:</strong> ${purposeLabel}</p>
      <p style="margin: 0; color: #555;"><strong>Date:</strong> ${signupDate}</p>
    </div>

    <p style="color: #666; font-size: 14px; margin-top: 20px;">
      This user has been automatically sent a welcome email.
    </p>
  </div>
</body>
</html>
        `,
        text: `
New Waitlist Signup! 🎉

Email: ${email}
Purpose: ${purposeLabel}
Date: ${signupDate}

This user has been automatically sent a welcome email.
        `
      };

      // Send emails with better error handling
      const results = { user: null, admin: null };

      try {
        console.log('Sending email to user:', email);
        results.user = await sgMail.send(userEmailContent);
        console.log('User email sent successfully');

        // Track successful email
        posthog.capture({
          distinctId: email,
          event: 'waitlist_email_sent',
          properties: {
            email_type: 'welcome',
            recipient: email,
            purpose: purposeLabel
          }
        });
      } catch (userError) {
        console.error('Failed to send user email:', userError);
        console.error('Error details:', {
          message: userError.message,
          code: userError.code,
          statusCode: userError.response?.statusCode,
          body: userError.response?.body
        });

        // Track email failure
        posthog.capture({
          distinctId: email,
          event: 'waitlist_email_failed',
          properties: {
            email_type: 'welcome',
            error: userError.message
          }
        });
      }

      // Only send admin email if ADMIN_EMAIL is configured
      if (process.env.ADMIN_EMAIL) {
        try {
          console.log('Sending admin notification to:', process.env.ADMIN_EMAIL);
          results.admin = await sgMail.send(adminEmailContent);
          console.log('Admin email sent successfully');
        } catch (adminError) {
          console.error('Failed to send admin email:', adminError);
        }
      }

      // Add to Google Sheets (after successful email send)
      // Only attempt if all required environment variables are present
      if (process.env.GOOGLE_SHEETS_ID &&
          process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL &&
          process.env.GOOGLE_PRIVATE_KEY) {
        try {
          console.log('Adding entry to Google Sheets...');

          // Use dynamic import to prevent initialization errors from breaking the route
          const { addToGoogleSheet } = await import('../../lib/googleSheets');
          const sheetResult = await addToGoogleSheet(email, purpose);

          if (sheetResult.success) {
            console.log('Successfully added to Google Sheet with ID:', sheetResult.id);
          } else {
            console.error('Failed to add to Google Sheet:', sheetResult.error);
          }
        } catch (sheetError) {
          console.error('Error with Google Sheets integration:', sheetError);
          // Don't fail the request if Google Sheets fails
          // The email was sent successfully, which is the primary action
        }
      } else {
        console.log('Google Sheets integration skipped - missing environment variables');
      }

      // Track successful signup
      posthog.capture({
        distinctId: email,
        event: 'waitlist_signup_success',
        properties: {
          purpose: purposeLabel,
          email_sent: !!results.user,
          admin_notified: !!results.admin,
          timestamp: new Date().toISOString()
        }
      });

      // Identify the user for future tracking
      posthog.identify({
        distinctId: email,
        properties: {
          email: email,
          purpose: purposeLabel,
          signup_date: new Date().toISOString(),
          source: 'waitlist_form'
        }
      });

      // Ensure events are sent before response
      await posthog.shutdown();

      // Return success response
      return Response.json(
        {
          success: true,
          message: 'Successfully joined the waitlist! Check your email for confirmation.'
        },
        { status: 200 }
      );

    } catch (error) {
      console.error('Error processing waitlist submission:', error);

      // Track API error
      posthog.capture({
        distinctId: email || 'anonymous',
        event: 'waitlist_api_error',
        properties: {
          error: error.message,
          error_type: error.name,
          has_response: !!error.response
        }
      });

      // Ensure events are sent
      await posthog.shutdown();

      // Check for specific SendGrid errors
      if (error.response) {
        console.error('SendGrid error response:', error.response.body);
      }

      return Response.json(
        {
          error: 'Failed to process your request. Please try again later.',
          details: process.env.NODE_ENV === 'development' ? error.message : undefined
        },
        { status: 500 }
      );
    }
  }