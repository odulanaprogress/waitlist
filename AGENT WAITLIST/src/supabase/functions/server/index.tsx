import { Hono } from "npm:hono@4";
import { cors } from "npm:hono@4/cors";
import * as kv from "./kv_store.tsx";

const app = new Hono();

// Enable CORS for all routes and methods
app.use(
  "/*",
  cors({
    origin: "*",
    allowHeaders: ["Content-Type", "Authorization"],
    allowMethods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    exposeHeaders: ["Content-Length"],
    maxAge: 600,
  }),
);

// Health check endpoint
app.get("/make-server-5fa32778/health", (c) => {
  return c.json({ status: "ok" });
});

// Waitlist signup endpoint
app.post("/make-server-5fa32778/waitlist", async (c) => {
  try {
    const body = await c.req.json();
    const { email, propertyType } = body;

    // Validate input
    if (!email || !propertyType) {
      console.log("Waitlist signup error: Missing email or propertyType");
      return c.json(
        { error: "Email and property type are required" },
        400
      );
    }

    // Basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      console.log(`Waitlist signup error: Invalid email format - ${email}`);
      return c.json(
        { error: "Invalid email format" },
        400
      );
    }

    const waitlistKey = `waitlist:${email.toLowerCase()}`;

    // Check if email already exists
    const existing = await kv.get(waitlistKey);
    if (existing) {
      console.log(`Waitlist signup: Email already exists - ${email}`);
      return c.json(
        { error: "Email already registered", alreadyExists: true },
        409
      );
    }

    // Get current waitlist count to assign queue position
    const countKey = "waitlist:count";
    const currentCount = (await kv.get(countKey)) || 0;
    const queuePosition = currentCount + 1;

    // Store waitlist entry
    const waitlistEntry = {
      email: email.toLowerCase(),
      propertyType,
      timestamp: new Date().toISOString(),
      queuePosition,
    };

    await kv.set(waitlistKey, waitlistEntry);
    await kv.set(countKey, queuePosition);

    console.log(`Waitlist signup successful: ${email} - Position #${queuePosition}`);
    
    // TODO: Send confirmation email
    // To integrate email notifications, add an email service like Resend:
    // 1. Set up a Resend account and get API key
    // 2. Add RESEND_API_KEY to Supabase Edge Function secrets
    // 3. Uncomment and configure the email sending code below
    
    // Example email integration:
    // const RESEND_API_KEY = Deno.env.get('RESEND_API_KEY');
    // if (RESEND_API_KEY) {
    //   try {
    //     await fetch('https://api.resend.com/emails', {
    //       method: 'POST',
    //       headers: {
    //         'Authorization': `Bearer ${RESEND_API_KEY}`,
    //         'Content-Type': 'application/json',
    //       },
    //       body: JSON.stringify({
    //         from: 'AGENT <noreply@yourdomain.com>',
    //         to: [email],
    //         subject: 'Welcome to AGENT - You\'re on the Waitlist! 🏠',
    //         html: `<h1>Welcome! You're #${queuePosition} on the waitlist.</h1>`
    //       }),
    //     });
    //   } catch (error) {
    //     console.log('Email send failed:', error);
    //   }
    // }

    return c.json({
      success: true,
      message: "Successfully joined waitlist",
      queuePosition,
    });
  } catch (error) {
    console.log(`Waitlist signup error: ${error.message}`, error);
    return c.json(
      { error: "Failed to process signup. Please try again." },
      500
    );
  }
});

// Get waitlist count endpoint
app.get("/make-server-5fa32778/waitlist/count", async (c) => {
  try {
    const countKey = "waitlist:count";
    const count = (await kv.get(countKey)) || 0;
    
    return c.json({
      count,
      spotsLeft: Math.max(0, 200 - count),
    });
  } catch (error) {
    console.log(`Waitlist count error: ${error.message}`, error);
    return c.json(
      { error: "Failed to fetch count" },
      500
    );
  }
});

// Get all waitlist entries (admin endpoint)
app.get("/make-server-5fa32778/waitlist/all", async (c) => {
  try {
    const entries = await kv.getByPrefix("waitlist:");
    
    // Filter out the count entry and sort by queue position
    const waitlistEntries = entries
      .filter((entry) => entry.key !== "waitlist:count")
      .map((entry) => entry.value)
      .sort((a, b) => a.queuePosition - b.queuePosition);
    
    return c.json({
      total: waitlistEntries.length,
      entries: waitlistEntries,
    });
  } catch (error) {
    console.log(`Waitlist fetch all error: ${error.message}`, error);
    return c.json(
      { error: "Failed to fetch waitlist entries" },
      500
    );
  }
});

Deno.serve(app.fetch);