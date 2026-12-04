
import { useState } from "react";
import { useSearchParams } from "react-router-dom";

import CreateSecretForm from "../Components/CreateSecretForm.jsx";
import EncryptSecretForm from "../Components/EncryptSecretForm.jsx";

function Create() {

    const [searchParams] = useSearchParams();

    const [mode, setMode] = useState(
        searchParams.get("mode") === "file" ? "file" : "text"
    );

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
