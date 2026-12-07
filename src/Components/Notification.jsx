const ErrorNotification = ({ errorMessage }) => {
    if (errorMessage === null) {
        return null
    }
    return (
        <div className="errorMessage">
            {errorMessage}
        </div>
    )
}

const SuccessNotification = ({ successMessage }) => {
    if (successMessage === null) {
        return null
    }
    return (
        <div className="successMessage">
            {successMessage}
        </div>
    )
}

export default { ErrorNotification, SuccessNotification }