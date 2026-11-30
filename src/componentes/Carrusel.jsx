export default function Carrusel() {
    return (
        <div id="carouselExampleAutoplaying" className="carousel slide" data-bs-autoplay="true" style={{width:"500px"}}>
            <div className="carousel-inner">
                <div className="carousel-item active">
                    <img src="imagen1.png" className="d-block w-100 rounded-5" alt="..." />
                </div>
                <div className="carousel-item">
                    <img src="imagen2.jpg" className="d-block w-100 rounded-5" alt="..." />
                </div>
                <div className="carousel-item">
                    <img src="imagen3.jpg" className="d-block w-100 rounded-5" alt="..." />
                </div>
            </div>
            <div className="d-flex justify-content-between align-items-center">
                <div className="carousel-indicators">
                    <button type="button" data-bs-target="#carouselExampleAutoplaying" data-bs-slide-to="0" className="active" aria-current="true" aria-label="Slide 1"></button>
                    <button type="button" data-bs-target="#carouselExampleAutoplaying" data-bs-slide-to="1" aria-label="Slide 2"></button>
                    <button type="button" data-bs-target="#carouselExampleAutoplaying" data-bs-slide-to="2" aria-label="Slide 3"></button>
                </div>
                <div>
                    <button className="btn-icon btn-sm carousel-control-play-pause" type="button" data-bs-target="#carouselExampleAutoplaying" aria-label="Pause" data-bs-pause-label="Pause" data-bs-play-label="Play">
                        <span className="carousel-icon-pause" aria-hidden="true"></span>
                        <span className="carousel-icon-play" aria-hidden="true"></span>
                    </button>
                    <button className="btn-icon btn-sm" type="button" data-bs-target="#carouselExampleAutoplaying" data-bs-slide="prev">
                        <span className="carousel-icon-prev" aria-hidden="true"></span>
                        <span className="visually-hidden">Previous</span>
                    </button>
                    <button className="btn-icon btn-sm" type="button" data-bs-target="#carouselExampleAutoplaying" data-bs-slide="next">
                        <span className="carousel-icon-next" aria-hidden="true"></span>
                        <span className="visually-hidden">Next</span>
                    </button>
                </div>
            </div>
        </div>
    )
}