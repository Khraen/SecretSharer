import "./About.css"
import { MessageCircleMore, Folder } from "lucide-react";

function About(){


    return (
        <div>
            <h1 id="title">
                <span style={{color:"white"}}>ABOUT</span> SECRET SHARER
            </h1>
            <p id="sub-text"> 
                A privacy-focused tool for sharing conidential information.
            </p>

            <hr className="break" id="break1"></hr>
            <div className="about-box" id="what-box">
                <h1 className="about-box-header" >What do we mean by secrets?</h1>
                <p className="about-box-description"> 
                    Secret Sharer is a browser-based encryption application designed to protect private messages 
                    and sensitive files. It allows users to encrypt information locally before sharing it with others.
                </p>

            </div>
            <div className="about-box" id="why-box">
                <h1 className="about-box-header">WHY USE SECRET SHARER?</h1>
                <p className="about-box-description"> 
                    Sending confidential information through ordinary messaging services can leave copies stored in  
                    conversations and online accounts. Secret Sharer helps protect that information by encrypting it before it is shared.
                </p>

            </div>

            <div id="what-can-you-protect-section">
                <hr className="break" id="break2"></hr>
                <h1 id="what-can-you-protect-header"> WHAT CAN YOU PROTECT? </h1>
                <hr className="break" id="break3"></hr>
            </div>
            <div className="wrapper">
                <div className="little-box" id="little-box1">
                    <MessageCircleMore id="message-icon" />
                    <hr id="vertical-hr"></hr>
                <div className="little-box-inner-div">
                    
                    <h1>
                        PRIVATE MESSAGES
                    </h1>
                    <p>
                        Confidential notes, passwords, API keys, and sensitive text.
                    </p>

                </div>

            </div>
            <div className="little-box" id="little-box2">
                <Folder id="folder-icon" />
                <hr id="vertical-hr"></hr>
                <div className="little-box-inner-div">
                    <h1>
                        ENCRYPTED FILES
                    </h1>
                    <p>
                        Images, Documents, PDFs, and collections of private files.
                    </p>
            </div>
            </div>
            


            </div>
            
        </div>
        
        
    )

}

export default About