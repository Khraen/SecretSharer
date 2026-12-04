import { useState } from "react";

import CreateSecretForm from "../Components/CreateSecretForm.jsx";
import EncryptSecretForm from "../Components/EncryptSecretForm.jsx";

function Create() {
    const [mode, setMode] = useState("text");

    return (
        <>
            {mode === "text" ? (
                <CreateSecretForm
                    mode={mode}
                    setMode={setMode}
                />
            ) : (
                <EncryptSecretForm
                    mode={mode}
                    setMode={setMode}
                />
            )}
        </>
    );
}

export default Create;