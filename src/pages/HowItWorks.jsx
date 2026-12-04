import "./HowItWorks.css"

function HowItWorks(){


    return(
        <div id="card-container">
            <h1 id = "title"> How it Works!</h1>

            <hr id="break-line"></hr>
            <h2 id="sub-title"> Creating Secrets! From plaintext to link and back!</h2>   
            <div className="step-container">
                <button className="step-count" >1</button>
                <div className="step-description-container">
                    <p className="step-description"> Write your private message</p>
                    <p className="sub-description"> Enter the confidential information you want to share, such as a private note, password, or API key. Choose a passphrase to protect it.</p>
                </div>
                
            </div>

            <div className="step-container">
                <button className="step-count" >2</button>
                <div className="step-description-container">
                    <p className="step-description"> Generate an encryption key</p>
                    <p className="sub-description"> Your browser uses PBKDF2 with a randomly generated salt to derive an encryption key from your passphrase.</p>
                </div>
                
            </div>

            <div className="step-container">
                <button className="step-count" >3</button>
                <div className="step-description-container">
                    <p className="step-description"> You write a secret and choose a passphraseYou write a secret and choose a passphrase</p>
                    <p className="sub-description"> AES-GCM encrypts the message directly in your browser, converting readable information into protected ciphertext.</p>
                </div>
                
            </div>

            <div className="step-container">
                <button className="step-count" >4</button>
                <div className="step-description-container">
                    <p className="step-description"> Create and share the link</p>
                    <p className="sub-description"> Secret Sharer packages the encrypted information into a shareable URL. Send the link to your recipient and provide the passphrase separately.</p>
                </div>
                
            </div>

            <div className="step-container">
                <button className="step-count" >5</button>
                <div className="step-description-container">
                    <p className="step-description"> Recipient unlocks the secret</p>
                    <p className="sub-description"> The recipient opens the link, enters the correct passphrase, and decrypts the message locally in their browser.</p>
                </div>
                
            </div>

            <hr id="break-line"></hr>

            <h2 id="sub-title"> How encryption and decryption works</h2>   
            <div className="step-container">
                <button className="step-count" >1</button>
                <div className="step-description-container">
                    <p className="step-description"> Select your files</p>
                    <p className="sub-description">Choose one or more files from your device. Secret Sharer can support images, PDFs, documents, and other file types.</p>
                </div>
                
            </div>

            <div className="step-container">
                <button className="step-count" >2</button>
                <div className="step-description-container">
                    <p className="step-description"> Create a secure vault</p>
                    <p className="sub-description">  The selected files are prepared as a single package. Choose a passphrase that will be required to unlock the vault.</p>
                </div>
                
            </div>

            <div className="step-container">
                <button className="step-count" >3</button>
                <div className="step-description-container">
                    <p className="step-description">Encrypt the vault</p>
                    <p className="sub-description">  Your browser encrypts the package using AES-GCM. The original file contents are protected before the encrypted package is shared.</p>
                </div>
                
            </div>

            <div className="step-container">
                <button className="step-count" >4</button>
                <div className="step-description-container">
                    <p className="step-description">Download and Share!</p>
                    <p className="sub-description"> Download the encrypted .secretsecret file and send it to your friend using your preferred file sharing method. </p>
                </div>
                
            </div>

            <div className="step-container">
                <button className="step-count" >5</button>
                <div className="step-description-container">
                    <p className="step-description"> Import and decrypt</p>
                    <p className="sub-description">The recipient visits Secret Sharer's Decrypt page, imports the encrypted package, enters the correct passphrase, and accesses the files</p>
                </div>
                
            </div>
            
        </div>
    )
}

export default HowItWorks