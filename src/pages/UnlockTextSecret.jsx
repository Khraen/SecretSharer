
import { useState, useEffect } from "react";
import { decryptMessage } from "../utils/crypto.js";
import "./UnlockTextSecret.css";

function UnlockTextSecret() {

    const [accessKey, setAccessKey] = useState("");
    const [message, setMessage] = useState("");
    const [displayedText, setDisplayedText] = useState("");
    const [error, setError] = useState("");

    const [deadline, setDeadline] = useState(null);
    const [timeLeft, setTimeLeft] = useState(0);
    const [viewExpired, setViewExpired] = useState(false);

    // Create a storage identifier for this encrypted link
    async function getStorageKey(encrypted) {
        const bytes = new TextEncoder().encode(encrypted);
        const hash = await crypto.subtle.digest("SHA-256", bytes);

        const id = Array.from(new Uint8Array(hash))
            .map(byte => byte.toString(16).padStart(2, "0"))
            .join("");

        return "secret-view-" + id;
    }

    // Unlock the encrypted message
    async function handleUnlock() {
        try {
            setError("");
            setMessage("");
            setDisplayedText("");
            setViewExpired(false);
            setDeadline(null);
            setTimeLeft(0);

            const encrypted = window.location.hash.slice(1);

            if (!encrypted) {
                throw new Error("No encrypted message found.");
            }

            const storageKey = await getStorageKey(encrypted);

            // Check if this browser has already used its viewing time
            const savedDeadline = Number(localStorage.getItem(storageKey));

            if (savedDeadline && Date.now() >= savedDeadline) {
                setViewExpired(true);
                return;
            }

            // Decrypt the message and its settings
            const decrypted = await decryptMessage(encrypted, accessKey);

            const countdown = decrypted.countdown || 0;
            const expiresAt = decrypted.expiresAt;

            let viewingDeadline = savedDeadline || null;

            // Start the viewing period only once in this browser
            if (countdown > 0 && !viewingDeadline) {
                viewingDeadline = Date.now() + countdown * 1000;
                localStorage.setItem(storageKey, String(viewingDeadline));
            }

            // Use whichever deadline comes first
            let finalDeadline = viewingDeadline;

            if (expiresAt !== null && expiresAt !== undefined) {
                finalDeadline = finalDeadline
                    ? Math.min(finalDeadline, expiresAt)
                    : expiresAt;
            }

            if (finalDeadline !== null) {
                if (Date.now() >= finalDeadline) {
                    setViewExpired(true);
                    return;
                }

                setDeadline(finalDeadline);

                setTimeLeft(
                    Math.ceil((finalDeadline - Date.now()) / 1000)
                );
            }

            setMessage(decrypted.message);

        } catch (error) {
            setError(error.message);
        }
    }

    // Type the decrypted message one character at a time
    useEffect(() => {
        if (!message || viewExpired) return;

        let index = 0;

        const interval = setInterval(() => {
            index++;

            setDisplayedText(message.slice(0, index));

            if (index >= message.length) {
                clearInterval(interval);
            }
        }, 65);

        return () => clearInterval(interval);

    }, [message, viewExpired]);

    // Check the deadline while the message is visible
    useEffect(() => {
        if (deadline === null || viewExpired) return;

        function updateTimer() {
            const remaining = Math.max(
                0,
                Math.ceil((deadline - Date.now()) / 1000)
            );

            setTimeLeft(remaining);

            if (Date.now() >= deadline) {
                setViewExpired(true);
                setMessage("");
                setDisplayedText("");
            }
        }

        updateTimer();

        const interval = setInterval(updateTimer, 250);

        return () => clearInterval(interval);

    }, [deadline, viewExpired]);

    return (
        <div className="unlock-page">

            {!message && !viewExpired && (
                <div className="unlock-controls">

                    <h1 id="unlock-title">UNLOCK SECRET</h1>

                    <p id="enter-key-message">
                        Enter the Access Key to reveal your message.
                    </p>

                    <input
                        type="password"
                        id="enter-key-bar"
                        placeholder="ENTER ACCESS KEY"
                        value={accessKey}
                        onChange={(event) => setAccessKey(event.target.value)}
                    />

                    <button
                        type="button"
                        id="decrypt-button"
                        onClick={handleUnlock}
                    >
                        [ UNLOCK SECRET ]
                    </button>

                    {error && (
                        <p className="countdown-display" role="alert">
                            {error}
                        </p>
                    )}

                </div>
            )}

            {message && !viewExpired && (
                <>
                    <div id="text-container">
                        <span id="displayed-text">{displayedText}</span>
                        <span className="typing-cursor">|</span>
                    </div>

                    {deadline !== null && (
                        <p className="countdown-display">
                            TIME REMAINING: {timeLeft}s
                        </p>
                    )}
                </>
            )}

            {viewExpired && (
                <div className="countdown-display">
                    <p >SECRET NO LONGER AVAILABLE</p>
                </div>
            )}

        </div>
    );
}

export default UnlockTextSecret;
