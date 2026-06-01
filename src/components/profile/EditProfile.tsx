import {useState} from "react";

const EditProfile = () => {
    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");

    const handleClickSaveAndClose = () => {
        //TODO
        alert("Save and close clicked");
    }

    const handleClickCloseWithoutSave = () => {
        //TODO
        alert("Close without save clicked");
    }

    const handleClickClear = () => {
        setFirstName("");
        setLastName("");
    }

    return (
        <>
            <label>First Name:
                <input
                    type="text"
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}/>
            </label>
            <label>Last Name:
                <input
                    type="text"
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}/>
            </label>
            <button onClick={handleClickSaveAndClose}>Save and close</button>
            <button onClick={handleClickCloseWithoutSave}>Close withaut save</button>
            <button onClick={handleClickClear}>Clear</button>
        </>
    );
};

export default EditProfile;