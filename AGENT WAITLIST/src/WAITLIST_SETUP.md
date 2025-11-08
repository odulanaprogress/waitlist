# AGENT Waitlist - Backend Integration Guide

## ✅ What's Been Set Up

Your AGENT waitlist now has a **fully functional backend** powered by Supabase! Here's what's working:

### 🎯 Features
- ✨ **Waitlist Signups**: Users can join the waitlist with their email and property type preference
- 💾 **Data Storage**: All signups are stored in Supabase's key-value store
- 🔒 **Duplicate Prevention**: Users can't sign up twice with the same email
- 📊 **Real-time Counting**: Track total signups and spots remaining
- 🎨 **Beautiful UI**: Loading states, error handling, and success animations
- 📱 **Toast Notifications**: User-friendly feedback for all actions
- 👨‍💼 **Admin Dashboard**: View all waitlist entries in a beautiful table

---

## 🚀 How to Use

### For Regular Users (Waitlist Page)
1. Visit your app's main URL
2. Fill in email and select property type
3. Click "Join Waitlist"
4. See confirmation with queue position!

### For Admin (View Signups)
1. Visit your app URL with `?admin=true` (e.g., `https://your-app.com/?admin=true`)
2. See all waitlist entries in a table
3. Click "Refresh" to update the data
4. View total signups and spots remaining

---

## 📡 API Endpoints

Your backend server has these endpoints:

### 1. **POST /make-server-5fa32778/waitlist**
Join the waitlist
```javascript
// Request
{
  "email": "user@example.com",
  "propertyType": "Moving Within State"
}

// Response (Success)
{
  "success": true,
  "message": "Successfully joined waitlist",
  "queuePosition": 42
}

// Response (Error - Duplicate)
{
  "error": "Email already registered",
  "alreadyExists": true
}
```

### 2. **GET /make-server-5fa32778/waitlist/count**
Get total signups and spots left
```javascript
// Response
{
  "count": 42,
  "spotsLeft": 158
}
```

### 3. **GET /make-server-5fa32778/waitlist/all**
Get all waitlist entries (admin)
```javascript
// Response
{
  "total": 42,
  "entries": [
    {
      "email": "user@example.com",
      "propertyType": "Moving Within State",
      "timestamp": "2025-10-10T12:00:00.000Z",
      "queuePosition": 1
    },
    ...
  ]
}
```

---

## 🗄️ Data Structure

### Key-Value Store Schema
```javascript
// Individual waitlist entry
Key: "waitlist:user@example.com"
Value: {
  email: "user@example.com",
  propertyType: "Moving Within State",
  timestamp: "2025-10-10T12:00:00.000Z",
  queuePosition: 42
}

// Total count
Key: "waitlist:count"
Value: 42
```

---

## 🔧 Technical Details

### Frontend (`/components/AgentWaitlist.tsx`)
- **State Management**: Uses React hooks for form state, loading, and errors
- **API Calls**: Fetches to Supabase edge function endpoints
- **Toast Notifications**: Uses Sonner for user feedback
- **Form Validation**: Email validation and required fields
- **Error Handling**: Displays inline errors with retry capability

### Backend (`/supabase/functions/server/index.tsx`)
- **Framework**: Hono web server running on Supabase Edge Functions
- **Storage**: Uses Supabase KV store for data persistence
- **CORS**: Open CORS for all origins (configure for production)
- **Logging**: Console logging for all operations
- **Validation**: Email format and required field validation

---

## 📊 Viewing Your Data

### Option 1: Admin Dashboard (Recommended)
Visit `?admin=true` to see a beautiful table of all signups.

### Option 2: Supabase Dashboard
1. Go to your Supabase project
2. Navigate to Database → Tables
3. Find the `kv_store_5fa32778` table
4. View entries starting with `waitlist:`

### Option 3: API Call
```bash
curl https://YOUR_PROJECT_ID.supabase.co/functions/v1/make-server-5fa32778/waitlist/all \
  -H "Authorization: Bearer YOUR_ANON_KEY"
```

---

## 🎨 Customization

### Change Waitlist Limit
Currently set to 200 spots. To change:

1. **Frontend** (`/components/AgentWaitlist.tsx`):
   - Find `200 - count` and change 200 to your desired limit

2. **Admin Dashboard** (`/components/WaitlistAdmin.tsx`):
   - Find `200 - total` and change 200 to your desired limit

### Add More Fields
To collect additional data (e.g., phone, location):

1. **Frontend Form**: Add new input fields
2. **Backend**: Update the POST handler to accept new fields
3. **Storage**: Add fields to the stored object

---

## 🔐 Security Notes

- ✅ Email validation prevents invalid entries
- ✅ Duplicate detection prevents spam
- ✅ Environment variables keep keys secure
- ⚠️ Consider adding rate limiting for production
- ⚠️ Consider adding authentication for admin dashboard in production

---

## 🐛 Troubleshooting

### "Failed to process signup"
- Check browser console for errors
- Verify Supabase project is running
- Check network tab for failed requests

### "Network error"
- Verify internet connection
- Check if Supabase is accessible
- Ensure correct project ID in `/utils/supabase/info.tsx`

### Admin page shows no entries
- Make sure users have signed up first
- Click "Refresh" button
- Check browser console for errors

---

## 🎉 Next Steps

1. **Test the waitlist**: Sign up with a few test emails
2. **View the admin dashboard**: Visit `?admin=true` to see your entries
3. **Share your waitlist**: Start collecting real signups!
4. **Export data**: Copy table data from admin dashboard to spreadsheet
5. **Launch preparation**: Plan your email campaigns for when you launch

---

## 💡 Tips

- **Queue Position**: First signup gets #1, second gets #2, etc.
- **Timestamps**: All in ISO 8601 format (UTC)
- **Email Format**: Automatically converted to lowercase for consistency
- **Property Types**: Predefined list, easy to customize

---

**Everything is ready! Your waitlist is fully functional and collecting data.** 🚀
