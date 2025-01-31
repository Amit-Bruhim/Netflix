function IframeCloseButton() {

    // add handling of close button
    const handleClose = () => {
        if (window.self !== window.top) {  // If inside an iframe
            window.parent.postMessage("closeIframe", "*");  // Send message to parent
        } else {
            window.location.href = "/LogInHomePage";  // Redirect if NOT in an iframe
        }
    };

    return (
        // Back to Home Button
        <button
            onClick={handleClose}
            style={{
                position: 'absolute',
                top: '10px',
                right: '30px',
                backgroundColor: 'rgba(0, 0, 0, 0.6)',
                border: 'none',
                color: 'white',
                fontSize: '24px',
                cursor: 'pointer',
                width: '40px',
                height: '40px',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                borderRadius: '50%',
            }}
        >
            ✕
        </button>
    )
}

export default IframeCloseButton