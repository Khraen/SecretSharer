
import "./EncryptSecretForm.css";
import { useState } from "react";
import { encryptFiles, downloadBlob } from "../utils/crypto.js";

function EncryptSecretForm({ mode, setMode }) {

    const [files, setFiles] = useState([]);
    const [accessKey, setAccessKey] = useState("");
    const [isEncrypting, setIsEncrypting] = useState(false);

    // Store the files selected by the user
    function handleFileChange(event) {
        const selectedFiles = Array.from(event.target.files);
        setFiles(selectedFiles);
    }

    // Remove a file from the selection
    function removeFile(indexToRemove) {
        setFiles(files.filter((file, index) => index !== indexToRemove));
    }

    // Encrypt the selected files and download the result
    async function handleEncryption() {
        try {
            setIsEncrypting(true);

            const encryptedFile = await encryptFiles(files, accessKey);

            downloadBlob(encryptedFile, "encrypted.secret");

        } catch (error) {
            alert(error.message);
        } finally {
            setIsEncrypting(false);
        }
    }

    return (
        <div className="outer-border file-form">

            <h1 className="create-something-header">
                CREATE SECRET
            </h1>

            <hr className="break-line" />

            <div id="toggle-container">
                <button
                    type="button"
                    className="toggle-btn"
                    id="plain-text-toggle-btn"
                    onClick={() => setMode("text")}
                >
                    Plaintext
                </button>

                <button
                    type="button"
                    className="toggle-btn"
                    id="file-toggle-btn"
                    onClick={() => setMode("file")}
                >
                    Files
                </button>
            </div>

            <hr className="break-line" />

            <div className="data-label">
                <p className="data-payload-label">FILE_PAYLOAD</p>
            </div>

            <div className="file-upload-area">
                <label htmlFor="file-upload" className="file-upload-label">
                    <span className="upload-icon">↑</span>
                    <span>SELECT FILES</span>
                    <span className="upload-description">
                        Images, PDFs, documents, and more
                    </span>
                </label>

                <input
                    type="file"
                    id="file-upload"
                    multiple
                    onChange={handleFileChange}
                />
            </div>

            {files.length > 0 && (
                <div className="selected-files">
                    <p className="selected-files-header">
                        SELECTED FILES ({files.length})
                    </p>

                    {files.map((file, index) => (
                        <div className="selected-file" key={index}>
                            <span>{file.name}</span>

                            <button
                                type="button"
                                className="remove-file-btn"
                                onClick={() => removeFile(index)}
                                aria-label={`Remove ${file.name}`}
                            >
                                ×
                            </button>
                        </div>
                    ))}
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
                Maximum combined file size: 50 MiB
            </p>

            <button
                type="button"
                className="encrypt-btn"
                onClick={handleEncryption}
                disabled={isEncrypting}
            >
                {isEncrypting
                    ? "[ ENCRYPTING... ]"
                    : "[ ENCRYPT AND DOWNLOAD ]"}
            </button>

        </div>
    );
}

export default EncryptSecretForm;
