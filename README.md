# Secret Sharer

**A secure, browser-based application for encrypting and sharing private messages and files.**

Secret Sharer allows users to encrypt sensitive information directly in their browser using AES-256-GCM encryption. Users can create encrypted message links, configure viewing restrictions, and encrypt multiple files into a single downloadable package.

**[Live Website](https://secret-sharer-one.vercel.app/)**

## Application Preview

### Homepage

<img width="1280" height="681" alt="image" src="https://github.com/user-attachments/assets/2f208eb6-3b64-4885-ad5a-65aa617db460" />




### Message Encryption

<img width="1268" height="680" alt="image" src="https://github.com/user-attachments/assets/5dff81a3-1d0e-4cb2-81d6-0bd0fab6f177" />


## Features

- **Encrypted Messages:** Create and share encrypted text messages through protected links.
- **File Encryption:** Encrypt multiple files into a single `.secret` package.
- **File Decryption:** Recover original files using the correct Access Key.
- **Access Key Protection:** Uses PBKDF2 with SHA-256 to derive AES-256 encryption keys.
- **Message Expiration:** Set an expiration period for encrypted messages.
- **Viewing Countdown:** Automatically hide messages after a selected viewing period.
- **Responsive Design:** Supports different screen sizes with a dark, cyberpunk-inspired interface.

## Technologies Used

- React
- JavaScript
- HTML & CSS
- Vite
- React Router
- Web Crypto API
- Vercel

## How It Works

Secret Sharer performs encryption and decryption locally in the browser.

When creating a secret, the application generates a random salt and derives an encryption key from the user's Access Key using PBKDF2 with SHA-256. AES-256-GCM then encrypts the message or files.

Only someone with the correct Access Key can decrypt the encrypted content.

**Security Note:** Expiration and viewing countdown restrictions are enforced by client-side JavaScript and do not guarantee permanent deletion or prevent independent decryption.

## Project Information

Developed as a final project for **CPSC 349 – Web Front-End Engineering**.

**GitHub:** https://github.com/Khraen/SecretSharer
