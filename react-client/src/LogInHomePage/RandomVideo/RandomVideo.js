function RandomVideo() {

    return (
        <video width="100%" height="325" loop muted autoPlay controls preload="auto">
            <source src="/videos/Green Book.mp4" type="video/mp4"></source>
        </video>
    );

}

export default RandomVideo