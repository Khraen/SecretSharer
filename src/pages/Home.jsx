
import "./Home.css"
function Home(){
/* <h2 className="Description"> A place wear you can create a secret of any kind, configure it however you like, and send it to whoever you want. </h2> */

    return (
        <div>
            <h1 className="Title" id="title1"> YOUR SECRETS. </h1>
            <h1 className="Title" id="title2"> YOUR CONTROLS. </h1>
            <h3 className="Subtext"> Encrpt private messages and files directly in your browser. </h3>
            <hr id="horizontal-bar-1"></hr>
            <div className="card-container">
                <div id="message-card">
                    <h6 className="card-header">Private Message</h6>
                    <p className="card-description"> Encrypt a message and generate a shareable link</p>
                    <button className="btn-shortcut" id="create-msg-btn"> Create Message </button>

                </div>
                <div id="file-card">
                    
                    <h6 className="card-header">File Encryption</h6>
                    <p className="card-description"> Encrypt multiple files into a downloadable vault </p>
                    <button className="btn-shortcut" id="encrypt-files-btn"> Encrypt Files  </button>
                </div>

            </div>

            <hr id="horizontal-bar-2"></hr>
            
            <p id="decrypt-description"> Already have an encrypted secret? Decrypt it here</p>

            <button id="try-it-button"> Decrypt Secret  </button>
 
        </div>
        
    )
}

export default Home