# 🔒 SECURITY CHECKLIST

## ⚠️ BEFORE PUSHING TO GITHUB

### ✅ Files to CHECK and SECURE:

1. **Remove or secure keystore files:**
   - [ ] Move `android/app/keystore.jks` out of project
   - [ ] Add `keystore.jks` to `.gitignore`
   - [ ] Use environment variables for keystore passwords

2. **Secure Google Services:**
   - [ ] Move `android/app/google-services.json` out of project
   - [ ] Add to `.gitignore`
   - [ ] Document setup instructions

3. **Environment Variables:**
   - [ ] Create `.env.example` with template values
   - [ ] Add `.env` to `.gitignore`
   - [ ] Document required environment variables

4. **Build Configuration:**
   - [ ] Remove hardcoded passwords from `build.gradle`
   - [ ] Use gradle.properties for sensitive values
   - [ ] Add gradle.properties to `.gitignore`

### 🚨 CRITICAL ISSUES FOUND:

1. **android/app/build.gradle:**
   ```
   Line 92: storePassword '7738259547'  ❌ EXPOSED
   Line 94: keyPassword '7738259547'    ❌ EXPOSED
   Line 98: storePassword '7738259547'  ❌ EXPOSED
   Line 100: keyPassword '7738259547'   ❌ EXPOSED
   ```

2. **Keystore file present:**
   ```
   android/app/keystore.jks  ❌ SHOULD NOT BE IN REPO
   ```

3. **Google Services file:**
   ```
   android/app/google-services.json  ❌ CONTAINS API KEYS
   ```

### 🔧 IMMEDIATE FIXES NEEDED:

1. **Update build.gradle to use environment variables:**
   ```gradle
   signingConfigs {
       release {
           storeFile file(MYAPP_UPLOAD_STORE_FILE)
           storePassword MYAPP_UPLOAD_STORE_PASSWORD
           keyAlias MYAPP_UPLOAD_KEY_ALIAS
           keyPassword MYAPP_UPLOAD_KEY_PASSWORD
       }
   }
   ```

2. **Create gradle.properties:**
   ```properties
   MYAPP_UPLOAD_STORE_FILE=release.keystore
   MYAPP_UPLOAD_KEY_ALIAS=bus_booking
   MYAPP_UPLOAD_STORE_PASSWORD=your_password_here
   MYAPP_UPLOAD_KEY_PASSWORD=your_password_here
   ```

3. **Update .gitignore (DONE ✅):**
   - Added keystore files
   - Added google-services.json
   - Added environment files

### 📋 POST-COMMIT CHECKLIST:

- [ ] Test build process with new configuration
- [ ] Verify sensitive files are not in repository
- [ ] Update documentation with setup instructions
- [ ] Share keystore and config files securely with team
- [ ] Set up CI/CD environment variables

## 🛡️ SECURITY BEST PRACTICES:

1. **Never commit:**
   - Keystore files
   - API keys
   - Passwords
   - Private keys
   - Environment files with real values

2. **Always use:**
   - Environment variables
   - Secure key management
   - Template files for configuration
   - Documentation for setup

3. **Team sharing:**
   - Use secure channels for sensitive files
   - Document all required configurations
   - Provide clear setup instructions