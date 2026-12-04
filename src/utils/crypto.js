
const encoder = new TextEncoder();
const decoder = new TextDecoder();

const SALT_SIZE = 16;
const IV_SIZE = 12;
const MAGIC = encoder.encode("SSV1");

// Maximum combined file size: 50 MiB
const MAX_FILE_SIZE = 50 * 1024 * 1024;

// Check Access Key requirements when creating a secret
function validateAccessKey(passphrase) {

    if (!passphrase) {
        throw new Error("Enter an Access Key.");
    }

    if (Array.from(passphrase).length < 8) {
        throw new Error("Access Key must be at least 8 characters.");
    }

    if (Array.from(passphrase).length > 128) {
        throw new Error("Access Key cannot exceed 128 characters.");
    }

    if (!/[A-Z]/.test(passphrase)) {
        throw new Error("Access Key must contain an uppercase letter.");
    }

    if (!/[a-z]/.test(passphrase)) {
        throw new Error("Access Key must contain a lowercase letter.");
    }

    if (!/[0-9]/.test(passphrase)) {
        throw new Error("Access Key must contain a number.");
    }

    if (!/[^A-Za-z0-9]/.test(passphrase)) {
        throw new Error("Access Key must contain a special character.");
    }
}

// Convert the Access Key into an AES-256 key
async function deriveKey(passphrase, salt) {

    const keyMaterial = await crypto.subtle.importKey(
        "raw",
        encoder.encode(passphrase),
        "PBKDF2",
        false,
        ["deriveKey"]
    );

    return crypto.subtle.deriveKey(
        {
            name: "PBKDF2",
            salt: salt,
            iterations: 250000,
            hash: "SHA-256"
        },
        keyMaterial,
        { name: "AES-GCM", length: 256 },
        false,
        ["encrypt", "decrypt"]
    );
}

// Encrypt bytes and include the information needed to decrypt
export async function encryptBytes(bytes, passphrase) {

    // Enforce requirements only when creating a secret
    validateAccessKey(passphrase);

    const salt = crypto.getRandomValues(new Uint8Array(SALT_SIZE));
    const iv = crypto.getRandomValues(new Uint8Array(IV_SIZE));
    const key = await deriveKey(passphrase, salt);

    const encrypted = new Uint8Array(
        await crypto.subtle.encrypt(
            { name: "AES-GCM", iv: iv },
            key,
            bytes
        )
    );

    // Package: SSV1 + salt + IV + encrypted data
    const result = new Uint8Array(
        MAGIC.length + SALT_SIZE + IV_SIZE + encrypted.length
    );

    result.set(MAGIC, 0);
    result.set(salt, MAGIC.length);
    result.set(iv, MAGIC.length + SALT_SIZE);
    result.set(encrypted, MAGIC.length + SALT_SIZE + IV_SIZE);

    return result;
}

// Decrypt bytes from an encrypted package
export async function decryptBytes(data, passphrase) {

    // Do not enforce new requirements on older secrets
    if (!passphrase) {
        throw new Error("Enter an Access Key.");
    }

    const bytes = new Uint8Array(data);
    const headerSize = MAGIC.length + SALT_SIZE + IV_SIZE;

    if (
        bytes.length < headerSize + 16 ||
        !MAGIC.every((value, index) => bytes[index] === value)
    ) {
        throw new Error("Invalid .secret package.");
    }

    const salt = bytes.slice(MAGIC.length, MAGIC.length + SALT_SIZE);
    const iv = bytes.slice(MAGIC.length + SALT_SIZE, headerSize);
    const encrypted = bytes.slice(headerSize);

    const key = await deriveKey(passphrase, salt);

    try {
        return new Uint8Array(
            await crypto.subtle.decrypt(
                { name: "AES-GCM", iv: iv },
                key,
                encrypted
            )
        );
    } catch {
        throw new Error("Incorrect Access Key or damaged data.");
    }
}

// Encrypt a message for sharing in a link
export async function encryptMessage(message, passphrase, expiration, countdown) {

    if (!message.trim()) {
        throw new Error("Enter a message to encrypt.");
    }

    // Calculate when the message expires
    let expiresAt = null;

    if (expiration === "15s") {
        expiresAt = Date.now() + 15 * 1000;
    } else if (expiration === "1h") {
        expiresAt = Date.now() + 60 * 60 * 1000;
    } else if (expiration === "24h") {
        expiresAt = Date.now() + 24 * 60 * 60 * 1000;
    } else if (expiration === "7d") {
        expiresAt = Date.now() + 7 * 24 * 60 * 60 * 1000;
    }

    // Package the message and its settings together
    const payload = {
        message: message,
        expiresAt: expiresAt,
        countdown: countdown
    };

    const bytes = encoder.encode(JSON.stringify(payload));

    const encrypted = await encryptBytes(bytes, passphrase);

    let binary = "";

    for (const byte of encrypted) {
        binary += String.fromCharCode(byte);
    }

    return btoa(binary)
        .replace(/\+/g, "-")
        .replace(/\//g, "_")
        .replace(/=+$/g, "");
}

// Decrypt a message from a shared link
export async function decryptMessage(encodedMessage, passphrase) {
    try {
        const base64 = encodedMessage
            .replace(/-/g, "+")
            .replace(/_/g, "/");

        const binary = atob(base64);

        const bytes = Uint8Array.from(
            binary,
            character => character.charCodeAt(0)
        );

        const decrypted = await decryptBytes(bytes, passphrase);

        // Convert decrypted JSON back into an object
        const payload = JSON.parse(decoder.decode(decrypted));

        // Check whether the secret has expired
        if (payload.expiresAt !== null && Date.now() >= payload.expiresAt) {
            throw new Error("This secret has expired.");
        }

        return payload;

    } catch (error) {
        if (error.message === "This secret has expired.") {
            throw error;
        }

        throw new Error("Invalid link, incorrect Access Key, or damaged data.");
    }
}

// Convert binary bytes into Base64
function bytesToBase64(bytes) {
    let binary = "";

    for (const byte of bytes) {
        binary += String.fromCharCode(byte);
    }

    return btoa(binary);
}

// Convert Base64 back into binary bytes
function base64ToBytes(base64) {
    const binary = atob(base64);

    return Uint8Array.from(
        binary,
        character => character.charCodeAt(0)
    );
}

// Encrypt multiple files into one .secret package
export async function encryptFiles(files, passphrase) {

    if (!files || files.length === 0) {
        throw new Error("Select at least one file.");
    }

    // Check requirements before processing files
    validateAccessKey(passphrase);

    const totalSize = Array.from(files).reduce(
        (total, file) => total + file.size,
        0
    );

    if (totalSize > MAX_FILE_SIZE) {
        throw new Error("Combined file size cannot exceed 50 MiB.");
    }

    const packagedFiles = [];

    // Read each original file
    for (const file of files) {
        const bytes = new Uint8Array(await file.arrayBuffer());

        packagedFiles.push({
            name: file.name,
            type: file.type,
            data: bytesToBase64(bytes)
        });
    }

    // Combine all files into one payload
    const payload = {
        format: "SecretSharerFilesV1",
        files: packagedFiles
    };

    const payloadBytes = encoder.encode(JSON.stringify(payload));

    // Encrypt the entire package
    const encrypted = await encryptBytes(payloadBytes, passphrase);

    return new Blob([encrypted], {
        type: "application/octet-stream"
    });
}

// Decrypt a .secret package and recover the original files
export async function decryptFiles(file, passphrase) {

    if (!file) {
        throw new Error("Select a .secret file.");
    }

    if (!file.name.toLowerCase().endsWith(".secret")) {
        throw new Error("Please select a .secret file.");
    }

    const encryptedBytes = new Uint8Array(await file.arrayBuffer());

    const decryptedBytes = await decryptBytes(encryptedBytes, passphrase);

    let payload;

    try {
        payload = JSON.parse(decoder.decode(decryptedBytes));
    } catch {
        throw new Error("Invalid encrypted file package.");
    }

    if (
        payload.format !== "SecretSharerFilesV1" ||
        !Array.isArray(payload.files)
    ) {
        throw new Error("Invalid encrypted file package.");
    }

    // Restore the original files
    try {
        return payload.files.map(fileData => ({
            name: fileData.name,
            blob: new Blob(
                [base64ToBytes(fileData.data)],
                {
                    type: fileData.type || "application/octet-stream"
                }
            )
        }));
    } catch {
        throw new Error("Unable to recover files from this package.");
    }
}

// Download a Blob as a file
export function downloadBlob(blob, filename) {

    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = url;
    link.download = filename;

    document.body.appendChild(link);
    link.click();
    link.remove();

    setTimeout(() => URL.revokeObjectURL(url), 1000);
}
