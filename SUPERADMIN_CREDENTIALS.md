# 🔐 Mahdia Blue & Green - SuperAdmin Credentials

## Database Connection
- **MongoDB URI**: `mongodb+srv://amaraala:CTGanshrlGKnnbV8@bleugreen.lvjvkcr.mongodb.net/mahdia_bluegreen`
- **Database Name**: `mahdia_bluegreen`
- **Cluster**: `bleugreen.lvjvkcr.mongodb.net`

## SuperAdmin Login Credentials

### 🎯 SuperAdmin Account
```
Email:    admin@mahdiabluegreen.com
Username: superadmin
Password: MahdiaAdmin2025!
Role:     superadmin
```

## Admin Dashboard Features

### Available Admin Roles:
1. **superadmin** - Full system access (can do everything)
   - User management
   - Role management
   - Content moderation
   - Questionnaire responses access
   - Full dashboard statistics

2. **analyst** - Creates/manages questionnaires, views responses
   - Create and manage questionnaires
   - View all questionnaire responses
   - Access dashboard statistics

3. **moderator** - Reviews/supervises content
   - Approve/reject articles and events
   - Delete content
   - Access dashboard statistics

### API Endpoints:

#### Dashboard
- `GET /api/admin/dashboard` - View dashboard statistics (all admin roles)

#### User Management (SuperAdmin only)
- `GET /api/admin/users` - Get all users
- `GET /api/admin/users/:id` - Get single user
- `PUT /api/admin/users/:id/role` - Change user role
- `DELETE /api/admin/users/:id` - Delete user

#### Content Moderation (Moderator & SuperAdmin)
- `GET /api/admin/posts` - Get all posts (including drafts)
- `PUT /api/admin/posts/:id/approve` - Approve/reject posts
- `DELETE /api/admin/posts/:id` - Delete any post

#### Analytics (Analyst & SuperAdmin)
- `GET /api/admin/responses` - View questionnaire responses

## How to Login

1. **Backend Login** (API):
   ```bash
   POST /api/auth/login
   Content-Type: application/json
   
   {
     "email": "admin@mahdiabluegreen.com",
     "password": "MahdiaAdmin2025!"
   }
   ```

2. **Frontend Login**:
   - Navigate to: `/auth` (login page)
   - Enter email: `admin@mahdiabluegreen.com`
   - Enter password: `MahdiaAdmin2025!`
   - After login, access admin panel at: `/admin`

## Running the Application

### Backend Server
```bash
cd Backend_blog-main
npm start
# Server runs on: http://localhost:5000
```

### Frontend Server
```bash
cd frontend
npm run dev
# Frontend runs on: http://localhost:5173 (Vite default)
```

## Security Notes

⚠️ **IMPORTANT SECURITY REMINDERS:**
1. Change the default superadmin password after first login
2. Never commit the `.env` file to Git (it's in `.gitignore`)
3. Use strong passwords for production
4. Enable 2FA if implementing it in the future
5. Regular security audits recommended

## Creating Additional Admin Users

To create more admin users, use the admin panel:
1. Login as superadmin
2. Go to Users section
3. Find the user you want to promote
4. Click "Change Role"
5. Select the desired role (analyst, moderator, or superadmin)

## Troubleshooting

### Can't connect to database?
- Verify MongoDB credentials in `.env`
- Check network connectivity
- Ensure MongoDB Atlas allows your IP address

### Forgot SuperAdmin Password?
- Run the seed script again: `node scripts/seedSuperAdmin.js`
- Or manually update in MongoDB

### Admin routes not working?
- Ensure you're authenticated (have valid JWT token)
- Verify the user role is correct
- Check server logs for errors

---

**Created**: December 7, 2025
**Platform**: Mahdia Blue & Green
**Repository**: https://github.com/zied1fatnassi/mahdia_bg
