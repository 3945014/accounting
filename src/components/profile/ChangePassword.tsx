import {useState} from "react";

const ChangePassword = () => {
    const [oldPassword, setOldPassword] = useState("");
    const [newPassword, setNewPassword] = useState("");
    const [confirmNewPassword, setConfirmNewPassword] = useState("");

    const handleClickSaveAndClose = () => {
        //TODO
        alert("Save and close clicked");
    }

    const handleClickCloseWithoutSave = () => {
        //TODO
        alert("Close without save clicked");
    }

    const handleClickClear = () => {
        setOldPassword("");
        setNewPassword("");
        setConfirmNewPassword("");
    }

    return (
        <>
            <label>Old password:
                <input
                    type="password"
                    value={oldPassword}
                    onChange={(e) => setOldPassword(e.target.value)}/>
            </label>
            <label>New password:
                <input
                    type="password"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}/>
            </label>
            <label>Confirm new password:
                <input
                    type="password"
                    value={confirmNewPassword}
                    onChange={(e) => setConfirmNewPassword(e.target.value)}/>
            </label>
            <button onClick={handleClickSaveAndClose}>Save and close</button>
            <button onClick={handleClickCloseWithoutSave}>Close withaut save</button>
            <button onClick={handleClickClear}>Clear</button>
        </>
    );
};

export default ChangePassword;