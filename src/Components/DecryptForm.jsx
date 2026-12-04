
import "./DecryptForm.css";
import { useState } from "react";
import { decryptFiles, downloadBlob } from "../utils/crypto.js";

function DecryptForm() {

    const [file, setFile] = useState(null);
    const [accessKey, setAccessKey] = useState("");
    const [decryptedFiles, setDecryptedFiles] = useState([]);
    const [isDecrypting, setIsDecrypting] = useState(false);
    const [error, setError] = useState("");

    // Store the selected .secret file
    function handleFileChange(event) {
        const selectedFile = event.target.files[0];

        setFile(selectedFile || null);
        setDecryptedFiles([]);
        setError("");
    }

    // Remove the selected file
    function removeFile() {
        setFile(null);
        setDecryptedFiles([]);
        setError("");
    }

    // Decrypt the selected package
    async function handleDecryption() {
        try {
            setIsDecrypting(true);
            setError("");
            setDecryptedFiles([]);

            const recoveredFiles = await decryptFiles(file, accessKey);

            setDecryptedFiles(recoveredFiles);

        } catch (error) {
            setError(error.message);
        } finally {
            setIsDecrypting(false);
        }
    }

    return (
        <div className="outer-border file-form">

            <h1 className="create-something-header">
                DECRYPT HERE
            </h1>

            <hr className="break-line" />

            <div className="data-label">
                <p className="data-payload-label">FILE_PAYLOAD</p>
            </div>

            <div className="file-upload-area">
                <label htmlFor="file-upload" className="file-upload-label">
                    <span className="upload-icon">↑</span>
                    <span>SELECT .secret FILE</span>
                    <span className="upload-description">
                        Browse for an encrypted package.
                    </span>
                </label>

                <input
                    type="file"
                    id="file-upload"
                    accept=".secret"
                    onChange={handleFileChange}
                />
            </div>

            {file && (
                <div className="selected-files">
                    <p className="selected-files-header">
                        SELECTED FILE (1)
                    </p>

                    <div className="selected-file">
                        <span>{file.name}</span>

                        <button
                            type="button"
                            className="remove-file-btn"
                            onClick={removeFile}
                            aria-label={`Remove ${file.name}`}
                        >
                            ×
                        </button>
                    </div>
                </div>
            )}

            <div className="passphrase-label">
                <p>Access Key</p>
            </div>

            <div className="key-form">
                <input
                    type="password"
                    className="key-input"
                    placeholder="ENTER ACCESS KEY"
                    value={accessKey}
                    onChange={(event) => setAccessKey(event.target.value)}
                />
            </div>

            <p id="key-help">
                Enter the Access Key used to encrypt this package.
            </p>

            {error && (
                <p className="decrypt-error" role="alert">
                    {error}
                </p>
            )}

            <button
                type="button"
                className="encrypt-btn"
                onClick={handleDecryption}
                disabled={isDecrypting}
            >
                {isDecrypting
                    ? "[ DECRYPTING... ]"
                    : "[ DECRYPT ]"}
            </button>

            {decryptedFiles.length > 0 && (
                <div className="selected-files">

                    <p className="selected-files-header">
                        DECRYPTED FILES ({decryptedFiles.length})
                    </p>

                    {decryptedFiles.map((recoveredFile, index) => (
                        <div className="selected-file" key={index}>

                            <span>{recoveredFile.name}</span>

                            <button
                                type="button"
                                className="download-file-btn"
                                onClick={() =>
                                    downloadBlob(
                                        recoveredFile.blob,
                                        recoveredFile.name
                                    )
                                }
                            >
                                DOWNLOAD
                            </button>

                        </div>
                    ))}
                </div>
            )}

        </div>
    );
}

export default DecryptForm;
