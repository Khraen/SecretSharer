import "./CreateSecretForm.css"
import { useState } from "react";
import { encryptMessage } from "../utils/crypto.js";
import "./CreateSecretForm.css";



function CreateSecretForm( {mode, setMode}) {

    const [message, setMessage] = useState("");
    const [accessKey, setAccessKey] = useState("");
    const [link, setLink] = useState("");
    const [expiration, setExpiration] = useState("none");
    const [countdown, setCountdown] = useState(0);


    async function HandleEncryption(){
        try {
            const encrypted = await encryptMessage(message,accessKey,expiration,countdown);

            const generatedLink = `${window.location.origin}/unlocktextsecret#${encrypted}`;

            setLink(generatedLink);
        } catch (error) {
            alert(error.message);
        }
    }


    return (
        <div className="outer-border plaintext-form">
            
                <h1 className="create-something-header"> CREATE SECRET </h1>

                <hr className="break-line"></hr>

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
                <hr className="break-line"></hr>
                <div className="data-label">

                    <p className="data-payload-label">DATA_PAYLOAD</p>
                    
                </div>

                <div className="message-form">
                   <textarea className="message-input" placeholder="ENTER YOUR MESSAGE" value={message} onChange={(event) => setMessage(event.target.value)}></textarea> 
                </div>
                

                <div className="passphrase-label">

                    <p> Access Key </p>
                    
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
                <p className="key-help"></p>

                <div id="security-controls-div">
                    <label id="expiration-label" htmlFor="expiration-dropdown">
                        Expiration:
                    </label>

                    <select id="expiration-dropdown" value={expiration} onChange={(event) => setExpiration(event.target.value)} >
                        <option value="15s">15 Seconds</option>
                        <option value="1h">1 Hour</option>
                        <option value="24h">24 Hours</option>
                        <option value="7d">7 Days</option>
                        <option value="none">None</option>
                    </select>

                </div>

                <div id= "view-countdown-div">
                    <p id="viewing-countdown-label"> Viewing Countdown</p>
                    <div id="countdown-option-holder">
                        <button type="button" className={`countdown-option-btn ${countdown === 15 ? "selected" : ""}`}
                            onClick={() => setCountdown(15)}
                        >
                            15 seconds
                        </button>

                        <button type="button" className={`countdown-option-btn ${countdown === 30 ? "selected" : ""}`}
                            onClick={() => setCountdown(30)}
                        >
                            30 seconds
                        </button>

                        <button type="button" className={`countdown-option-btn ${countdown === 60 ? "selected" : ""}`}
                            onClick={() => setCountdown(60)}
                        >
                            60 seconds
                        </button>

                        <button type="button" className={`countdown-option-btn ${countdown === 0 ? "selected" : ""}`}
                            onClick={() => setCountdown(0)}
                        >
                            None
                        </button>
                    </div>
                </div>

                <div id="link-field">
                    <p id="link-text"> LINK: {link} </p>
                </div>
                <button className="encrypt-btn" onClick={HandleEncryption}> [ INITIALIZE ENCRYPTION ] </button>
                
        </div>
    )
}

export default CreateSecretForm