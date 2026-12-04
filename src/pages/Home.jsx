
import "./Home.css";
import { useNavigate } from "react-router-dom";

function Home() {

    const navigate = useNavigate();

    return (
        <div>
            <h1 className="Title" id="title1">YOUR SECRETS.</h1>
            <h1 className="Title" id="title2">YOUR CONTROLS.</h1>

            <h3 className="Subtext">
                Encrypt private messages and files directly in your browser.
            </h3>

            <hr id="horizontal-bar-1" />

            <div className="card-container">
                <div id="message-card">
                    <h6 className="card-header">Private Message</h6>

                    <p className="card-description">
                        Encrypt a message and generate a shareable link
                    </p>

                    <button
                        type="button"
                        className="btn-shortcut"
                        id="create-msg-btn"
                        onClick={() => navigate("/create")}
                    >
                        Create Message
                    </button>
                </div>

                <div id="file-card">
                    <h6 className="card-header">File Encryption</h6>

                    <p className="card-description">
                        Encrypt multiple files into a downloadable vault
                    </p>

                    <button
                        type="button"
                        className="btn-shortcut"
                        id="encrypt-files-btn"
                        onClick={() => navigate("/create?mode=file")}
                    >
                        Encrypt Files
                    </button>
                </div>
            </div>

            <hr id="horizontal-bar-2" />

            <p id="decrypt-description">
                Already have an encrypted secret? Decrypt it here
            </p>

            <button
                type="button"
                id="try-it-button"
                onClick={() => navigate("/decrypt")}
            >
                Decrypt Secret
            </button>
        </div>
    );
}

export default Home;
