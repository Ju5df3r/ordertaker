# Network Troubleshooting for Mobile App

## Common Network Issues and Solutions

### 1. Check if XAMPP Apache is running
Make sure XAMPP Apache is running and accessible:
- Open XAMPP Control Panel
- Start Apache if it's not running
- Check that Apache shows as "Running" in green

### 2. Test backend from PC
Open your PC browser and test:
```
http://localhost/ordertaker/backend/api/login.php
```
If this doesn't work, XAMPP configuration needs fixing.

### 3. Test backend from network
Open your PC browser and test with your IP:
```
http://192.168.254.181/ordertaker/backend/api/login.php
```
If this doesn't work but localhost works, it's a firewall/network issue.

### 4. Windows Firewall
Windows Firewall might be blocking external connections. You need to:
1. Open Windows Defender Firewall
2. Allow Apache HTTP Server through both Private and Public networks
3. Or temporarily disable firewall for testing (not recommended for production)

### 5. XAMPP Apache Configuration
Check if Apache is listening on all interfaces:
1. Open `C:\xampp\apache\conf\httpd.conf`
2. Look for `Listen 80` - should be present
3. Look for `ServerName localhost:80` - should be present
4. No specific IP binding should be set

### 6. Verify Mobile Device is on Same Network
Make sure your mobile device is connected to the same WiFi network as your PC.
- PC IP: 192.168.254.181
- Mobile device should have similar IP (e.g., 192.168.254.xxx)

### 7. Test API URL from Mobile
Open your mobile browser and test:
```
http://192.168.254.181/ordertaker/backend/api/login.php
```
If this works in mobile browser but not in the app, it's an app configuration issue.

### 8. Check Expo Logs
The console logs will show what API URL the app is trying to use.
Look for:
- "Computed API URL: ..."
- "API Client initialized with baseURL: ..."
- "Attempting login with credentials:..."

### 9. Common Solutions

#### Solution A: Use Environment Variable
Create a `.env` file in the project root:
```
EXPO_PUBLIC_API_BASE_URL=http://192.168.254.181/ordertaker/backend/api
```

#### Solution B: Firewall Allow Apache
Run PowerShell as Administrator:
```powershell
New-NetFirewallRule -DisplayName "Apache HTTP Server" -Direction Inbound -LocalPort 80 -Protocol TCP -Action Allow
```

#### Solution C: Check Antivirus
Some antivirus software blocks network connections. Temporarily disable for testing.

## Quick Test Commands

### Test from PC:
```powershell
curl http://localhost/ordertaker/backend/api/login.php
curl http://192.168.254.181/ordertaker/backend/api/login.php
```

### Test from Mobile Browser:
```
http://192.168.254.181/ordertaker/backend/api/login.php
```

## Expected API Response
When you test the login endpoint, you should see:
```json
{
  "success": false,
  "message": "Email and password are required"
}
```
This confirms the backend is accessible.
